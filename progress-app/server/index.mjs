import { execFile } from "node:child_process";
import crypto from "node:crypto";
import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { createServer as createViteServer } from "vite";

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workspaceRoot = path.resolve(appRoot, "..");
const execFileAsync = promisify(execFile);
const topicsPath = path.join(workspaceRoot, "config/topics.json");
const progressPath = path.join(workspaceRoot, "progress/progress.json");
const questionLogsDir = path.join(workspaceRoot, "progress/questions");
const materialIndexPath = path.join(workspaceRoot, "context/material-index.md");
const sourceSummariesPath = path.join(workspaceRoot, "context/source-summaries.md");
const pdfPageCacheRoot = path.join(appRoot, ".cache/pdf-pages");

const allowedStatuses = new Set(["todo", "read"]);
function workspaceRelative(filePath) {
  return path.relative(workspaceRoot, filePath).split(path.sep).join("/");
}

function encodeRouteComponent(value) {
  return encodeURIComponent(value).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
}

function resolveWorkspaceFile(relativePath) {
  if (typeof relativePath !== "string" || !relativePath.trim()) {
    throw Object.assign(new Error("Invalid file path"), { statusCode: 400 });
  }

  const normalized = path.normalize(relativePath);
  if (path.isAbsolute(normalized) || normalized === ".." || normalized.startsWith(`..${path.sep}`)) {
    throw Object.assign(new Error("Invalid file path"), { statusCode: 400 });
  }

  const resolved = path.resolve(workspaceRoot, normalized);
  if (resolved !== workspaceRoot && !resolved.startsWith(`${workspaceRoot}${path.sep}`)) {
    throw Object.assign(new Error("Invalid file path"), { statusCode: 400 });
  }

  return resolved;
}

async function resolveRealWorkspaceFile(relativePath) {
  const resolved = resolveWorkspaceFile(relativePath);
  const [realWorkspaceRoot, realFilePath] = await Promise.all([fs.realpath(workspaceRoot), fs.realpath(resolved)]);

  if (realFilePath !== realWorkspaceRoot && !realFilePath.startsWith(`${realWorkspaceRoot}${path.sep}`)) {
    throw Object.assign(new Error("Invalid file path"), { statusCode: 400 });
  }

  return { requestedPath: resolved, realFilePath };
}

async function resolvePdfWorkspaceFile(relativePath) {
  const file = await resolveRealWorkspaceFile(relativePath);
  if (path.extname(file.requestedPath).toLowerCase() !== ".pdf") {
    throw Object.assign(new Error("Not a PDF file"), { statusCode: 400 });
  }
  return file;
}

function pdfCacheKey(relativePath, stat) {
  return crypto.createHash("sha1").update(`${relativePath}:${stat.size}:${stat.mtimeMs}`).digest("hex");
}

async function pdfPageCount(realFilePath) {
  const { stdout } = await execFileAsync("pdfinfo", [realFilePath], { maxBuffer: 1024 * 1024 });
  const match = /^Pages:\s+(\d+)/m.exec(stdout);
  if (!match) throw Object.assign(new Error("Cannot read PDF page count"), { statusCode: 500 });
  return Number(match[1]);
}

async function pdfPageInfo(relativePath) {
  const { requestedPath, realFilePath } = await resolvePdfWorkspaceFile(relativePath);
  const stat = await fs.stat(realFilePath);
  if (!stat.isFile()) throw Object.assign(new Error("File not found"), { statusCode: 404 });

  const workspacePath = workspaceRelative(requestedPath);
  const cacheKey = pdfCacheKey(workspacePath, stat);
  const pageCount = await pdfPageCount(realFilePath);
  return { workspacePath, realFilePath, cacheKey, pageCount };
}

async function renderPdfPage({ realFilePath, cacheKey, pageNumber }) {
  const cacheDir = path.join(pdfPageCacheRoot, cacheKey);
  await fs.mkdir(cacheDir, { recursive: true });
  const outputPrefix = path.join(cacheDir, `page-${String(pageNumber).padStart(4, "0")}`);
  const outputPath = `${outputPrefix}.png`;

  try {
    const stat = await fs.stat(outputPath);
    if (stat.isFile() && stat.size > 0) return outputPath;
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }

  await execFileAsync("pdftoppm", ["-f", String(pageNumber), "-l", String(pageNumber), "-singlefile", "-png", "-r", "120", realFilePath, outputPrefix], {
    maxBuffer: 1024 * 1024,
  });

  return outputPath;
}

async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, "utf8"));
}

async function writeJson(filePath, value) {
  const nextText = `${JSON.stringify(value, null, 2)}\n`;
  const tempPath = `${filePath}.tmp`;
  await fs.writeFile(tempPath, nextText, "utf8");
  await fs.rename(tempPath, filePath);
}

async function countFiles(root) {
  let files = 0;
  let bytes = 0;

  async function walk(current) {
    let entries;
    try {
      entries = await fs.readdir(current, { withFileTypes: true });
    } catch (error) {
      if (error && error.code === "ENOENT") {
        return;
      }
      throw error;
    }

    await Promise.all(
      entries.map(async (entry) => {
        const entryPath = path.join(current, entry.name);
        if (entry.isDirectory()) {
          await walk(entryPath);
          return;
        }
        if (!entry.isFile()) {
          return;
        }
        const stat = await fs.stat(entryPath);
        files += 1;
        bytes += stat.size;
      }),
    );
  }

  await walk(root);
  return { files, bytes };
}

function clampConfidence(value) {
  const numberValue = Number(value);
  if (!Number.isFinite(numberValue)) {
    return null;
  }
  return Math.max(0, Math.min(5, Math.round(numberValue)));
}

function dateOnly(date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return dateOnly(next);
}

function reviewIntervalDays(confidence) {
  if (confidence >= 5) return 21;
  if (confidence >= 4) return 14;
  if (confidence >= 3) return 7;
  if (confidence >= 2) return 3;
  return 1;
}

function normalizeStatus(status) {
  if (!allowedStatuses.has(status)) return null;
  return status === "todo" ? "todo" : "read";
}

function sanitizeProgressPatch(body) {
  const patch = {};

  if (Object.hasOwn(body, "confidence")) {
    const confidence = clampConfidence(body.confidence);
    if (confidence === null) {
      throw Object.assign(new Error("Invalid confidence"), { statusCode: 400 });
    }
    patch.confidence = confidence;
  }

  if (Object.hasOwn(body, "status")) {
    const status = normalizeStatus(body.status);
    if (!status) {
      throw Object.assign(new Error("Invalid status"), { statusCode: 400 });
    }
    patch.status = status;
  }

  if (Object.hasOwn(body, "repetitions")) {
    const repetitions = Number(body.repetitions);
    if (!Number.isInteger(repetitions) || repetitions < 0) {
      throw Object.assign(new Error("Invalid repetitions"), { statusCode: 400 });
    }
    patch.repetitions = repetitions;
  }

  for (const key of ["lastReviewed", "nextReview"]) {
    if (!Object.hasOwn(body, key)) {
      continue;
    }
    if (body[key] !== null && typeof body[key] !== "string") {
      throw Object.assign(new Error(`Invalid ${key}`), { statusCode: 400 });
    }
    patch[key] = body[key] || null;
  }

  return patch;
}

function parseTopicId(value) {
  const topicId = Number(value);
  if (!Number.isInteger(topicId) || topicId < 1) {
    throw Object.assign(new Error("Invalid topic id"), { statusCode: 400 });
  }
  return topicId;
}

function findProgressTopic(progress, topicId) {
  return progress.topics.find((topic) => topic.id === topicId);
}

function findTopic(topicsConfig, topicId) {
  return topicsConfig.topics.find((topic) => topic.id === topicId);
}

function findAgent(topicsConfig, slug) {
  return topicsConfig.agents.find((agent) => agent.slug === slug);
}

function questionFolderName(topicId) {
  return `topic-${String(topicId).padStart(2, "0")}`;
}

function questionFolderPath(topicId) {
  return path.join(questionLogsDir, questionFolderName(topicId));
}

function questionLogPath(topicId) {
  return path.join(questionFolderPath(topicId), "agent-log.md");
}

function questionStudyPath(topicId) {
  return path.join(questionFolderPath(topicId), "study.md");
}

function questionLogTemplate(topicsConfig, topic) {
  const agent = findAgent(topicsConfig, topic.primaryAgent);
  return `# Topic ${String(topic.id).padStart(2, "0")} Agent Log

- Topic: ${topic.title}
- Primary agent: ${agent?.name ?? topic.primaryAgent}
- Primary courses: ${topic.primaryCourses.join(", ") || "neuvedeno"}
- Support courses: ${topic.supportCourses.join(", ") || "žádné"}

Copilot/SZZ agents append compact entries here after answers, drills, corrections, and review sessions. Follow the logging contract in \`progress/questions/README.md\`.

## Entries

`;
}

async function ensureQuestionFolder(topicsConfig, topic) {
  const folderPath = questionFolderPath(topic.id);
  const logPath = questionLogPath(topic.id);
  await fs.mkdir(folderPath, { recursive: true });

  try {
    await fs.stat(logPath);
  } catch (error) {
    if (error && error.code === "ENOENT") {
      await fs.writeFile(logPath, questionLogTemplate(topicsConfig, topic), "utf8");
      return;
    }
    throw error;
  }
}

async function questionLogStat(topicId) {
  const logPath = questionLogPath(topicId);
  try {
    const stat = await fs.stat(logPath);
    return {
      topicId,
      path: workspaceRelative(logPath),
      updatedAt: stat.mtime.toISOString(),
      bytes: stat.size,
    };
  } catch (error) {
    if (error && error.code === "ENOENT") {
      return {
        topicId,
        path: workspaceRelative(logPath),
        updatedAt: null,
        bytes: 0,
      };
    }
    throw error;
  }
}

async function ensureQuestionFolders(topicsConfig) {
  await fs.mkdir(questionLogsDir, { recursive: true });
  await Promise.all(topicsConfig.topics.map((topic) => ensureQuestionFolder(topicsConfig, topic)));
  return Promise.all(topicsConfig.topics.map((topic) => questionLogStat(topic.id)));
}

async function readQuestionLog(topicsConfig, topicId) {
  const topic = findTopic(topicsConfig, topicId);
  if (!topic) {
    throw Object.assign(new Error("Topic not found"), { statusCode: 404 });
  }

  await ensureQuestionFolder(topicsConfig, topic);
  const logPath = questionLogPath(topicId);
  const [content, stat] = await Promise.all([fs.readFile(logPath, "utf8"), fs.stat(logPath)]);

  return {
    topicId,
    path: workspaceRelative(logPath),
    content,
    updatedAt: stat.mtime.toISOString(),
    bytes: stat.size,
  };
}

async function readQuestionStudy(topicsConfig, topicId) {
  const topic = findTopic(topicsConfig, topicId);
  if (!topic) {
    throw Object.assign(new Error("Topic not found"), { statusCode: 404 });
  }

  await ensureQuestionFolder(topicsConfig, topic);
  const studyPath = questionStudyPath(topicId);

  try {
    const [content, stat] = await Promise.all([fs.readFile(studyPath, "utf8"), fs.stat(studyPath)]);

    return {
      topicId,
      path: workspaceRelative(studyPath),
      content,
      updatedAt: stat.mtime.toISOString(),
      bytes: stat.size,
    };
  } catch (error) {
    if (error && error.code === "ENOENT") {
      return {
        topicId,
        path: workspaceRelative(studyPath),
        content: "",
        updatedAt: null,
        bytes: 0,
      };
    }
    throw error;
  }
}

async function writeQuestionStudy(topicsConfig, topicId, content) {
  const topic = findTopic(topicsConfig, topicId);
  if (!topic) {
    throw Object.assign(new Error("Topic not found"), { statusCode: 404 });
  }
  if (typeof content !== "string") {
    throw Object.assign(new Error("Invalid study content"), { statusCode: 400 });
  }
  if (content.length > 500000) {
    throw Object.assign(new Error("Study content too large"), { statusCode: 413 });
  }

  await ensureQuestionFolder(topicsConfig, topic);
  const studyPath = questionStudyPath(topicId);
  await fs.writeFile(studyPath, content, "utf8");
  return readQuestionStudy(topicsConfig, topicId);
}

async function buildState() {
  const topicsConfig = await readJson(topicsPath);
  const progress = await readJson(progressPath);
  const [materialStats, questionLogs] = await Promise.all([
    Promise.all(
      topicsConfig.agents.map(async (agent) => {
        const incomingPath = path.join(workspaceRoot, agent.contextDir, "incoming");
        const stat = await countFiles(incomingPath);
        return {
          agentSlug: agent.slug,
          contextDir: agent.contextDir,
          incomingPath: `${agent.contextDir}/incoming`,
          files: stat.files,
          bytes: stat.bytes,
        };
      }),
    ),
    ensureQuestionFolders(topicsConfig),
  ]);

  return {
    topicsConfig,
    progress,
    materialStats,
    questionLogs,
    paths: {
      topics: workspaceRelative(topicsPath),
      progress: workspaceRelative(progressPath),
      questions: workspaceRelative(questionLogsDir),
      materialIndex: workspaceRelative(materialIndexPath),
      sourceSummaries: workspaceRelative(sourceSummariesPath),
    },
  };
}

function asyncRoute(handler) {
  return (request, response, next) => {
    Promise.resolve(handler(request, response, next)).catch(next);
  };
}

async function main() {
  const app = express();
  const port = Number(process.env.PORT || 6767);
  const isProduction = process.env.NODE_ENV === "production";

  app.use(express.json({ limit: "1mb" }));

  app.get(
    "/api/state",
    asyncRoute(async (_request, response) => {
      response.json(await buildState());
    }),
  );

  app.get(
    "/api/question-logs/:id",
    asyncRoute(async (request, response) => {
      const topicId = parseTopicId(request.params.id);
      const topicsConfig = await readJson(topicsPath);
      response.json(await readQuestionLog(topicsConfig, topicId));
    }),
  );

  app.get(
    "/api/question-study/:id",
    asyncRoute(async (request, response) => {
      const topicId = parseTopicId(request.params.id);
      const topicsConfig = await readJson(topicsPath);
      response.json(await readQuestionStudy(topicsConfig, topicId));
    }),
  );

  app.put(
    "/api/question-study/:id",
    asyncRoute(async (request, response) => {
      const topicId = parseTopicId(request.params.id);
      const topicsConfig = await readJson(topicsPath);
      response.json(await writeQuestionStudy(topicsConfig, topicId, request.body?.content));
    }),
  );

  app.get(
    "/api/pdf-pages",
    asyncRoute(async (request, response) => {
      const { workspacePath, pageCount } = await pdfPageInfo(request.query.path);
      response.json({
        path: workspacePath,
        pageCount,
        pages: Array.from({ length: pageCount }, (_, index) => ({
          page: index + 1,
          href: `/api/pdf-page?path=${encodeRouteComponent(workspacePath)}&page=${index + 1}`,
        })),
      });
    }),
  );

  app.get(
    "/api/pdf-page",
    asyncRoute(async (request, response) => {
      const pageNumber = Number(request.query.page);
      if (!Number.isInteger(pageNumber) || pageNumber < 1) {
        response.status(400).json({ error: "Invalid page number" });
        return;
      }

      const info = await pdfPageInfo(request.query.path);
      if (pageNumber > info.pageCount) {
        response.status(404).json({ error: "Page not found" });
        return;
      }

      const imagePath = await renderPdfPage({ ...info, pageNumber });
      const image = await fs.readFile(imagePath);
      response.type("image/png");
      response.send(image);
    }),
  );

  app.get(
    "/api/files",
    asyncRoute(async (request, response) => {
      const { requestedPath, realFilePath } = await resolveRealWorkspaceFile(request.query.path);
      const stat = await fs.stat(realFilePath);
      if (!stat.isFile()) {
        response.status(404).json({ error: "File not found" });
        return;
      }

      const relativePath = workspaceRelative(requestedPath);
      const extension = path.extname(requestedPath).toLowerCase();

      if (extension === ".pdf") {
        response.type("application/pdf");
        response.setHeader("Content-Disposition", "inline");
      }

      response.sendFile(realFilePath);
    }),
  );

  app.patch(
    "/api/progress/topics/:id",
    asyncRoute(async (request, response) => {
      const topicId = parseTopicId(request.params.id);
      const progress = await readJson(progressPath);
      const topic = findProgressTopic(progress, topicId);
      if (!topic) {
        response.status(404).json({ error: "Topic not found" });
        return;
      }

      Object.assign(topic, sanitizeProgressPatch(request.body));
      progress.lastUpdated = new Date().toISOString();
      await writeJson(progressPath, progress);
      response.json({ topic, lastUpdated: progress.lastUpdated });
    }),
  );

  app.post(
    "/api/progress/topics/:id/review",
    asyncRoute(async (request, response) => {
      const topicId = parseTopicId(request.params.id);
      const progress = await readJson(progressPath);
      const topic = findProgressTopic(progress, topicId);
      if (!topic) {
        response.status(404).json({ error: "Topic not found" });
        return;
      }

      const confidence = Object.hasOwn(request.body, "confidence") ? clampConfidence(request.body.confidence) : topic.confidence;
      if (confidence === null) {
        response.status(400).json({ error: "Invalid confidence" });
        return;
      }

      const now = new Date();
      topic.confidence = confidence;
      topic.status = normalizeStatus(request.body.status) ?? "read";
      topic.repetitions = Number(topic.repetitions || 0) + 1;
      topic.lastReviewed = dateOnly(now);
      topic.nextReview = addDays(now, reviewIntervalDays(confidence));
      progress.lastUpdated = now.toISOString();
      await writeJson(progressPath, progress);
      response.json({ topic, lastUpdated: progress.lastUpdated });
    }),
  );

  if (isProduction) {
    app.use(express.static(path.join(appRoot, "dist")));
    app.use((request, response, next) => {
      if (request.method === "GET" && !request.path.startsWith("/api/")) {
        response.sendFile(path.join(appRoot, "dist/index.html"));
        return;
      }
      next();
    });
  } else {
    const vite = await createViteServer({
      root: appRoot,
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.use((error, _request, response, _next) => {
    const statusCode = error.statusCode || 500;
    response.status(statusCode).json({ error: error.message || "Internal server error" });
  });

  app.listen(port, () => {
    console.log(`SZZ progress app running at http://localhost:${port}`);
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
