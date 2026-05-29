import fs from "node:fs/promises";
import fsSync from "node:fs";
import path from "node:path";

const workspaceRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const topicsConfigPath = path.join(workspaceRoot, "config/topics.json");
const manifestPath = path.join(workspaceRoot, "context/shared/incoming/student-materials/manifest.md");
const questionsRoot = path.join(workspaceRoot, "progress/questions");

function workspaceRelative(filePath) {
  return path.relative(workspaceRoot, filePath).split(path.sep).join("/");
}

function encodeRouteComponent(value) {
  return encodeURIComponent(value).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
}

function fileHref(relativePath, topicId = null) {
  if (topicId) {
    return `/#/topic/${topicId}?file=${encodeRouteComponent(relativePath)}`;
  }
  return mediaHref(relativePath);
}

function mediaHref(relativePath) {
  return `/api/files?path=${encodeRouteComponent(relativePath)}`;
}

function markdownLink(relativePath, label = relativePath, topicId = null) {
  const safeLabel = label.replaceAll("[", "(").replaceAll("]", ")");
  return `[${safeLabel}](${fileHref(relativePath, topicId)})`;
}

async function exists(filePath) {
  try {
    await fs.stat(filePath);
    return true;
  } catch (error) {
    if (error?.code === "ENOENT") return false;
    throw error;
  }
}

async function listFiles(root) {
  const result = [];
  async function walk(current) {
    let entries;
    try {
      entries = await fs.readdir(current, { withFileTypes: true });
    } catch (error) {
      if (error?.code === "ENOENT") return;
      throw error;
    }

    for (const entry of entries) {
      const entryPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await walk(entryPath);
      } else if (entry.isFile()) {
        result.push(entryPath);
      }
    }
  }
  await walk(root);
  return result.sort((a, b) => workspaceRelative(a).localeCompare(workspaceRelative(b)));
}

function parseTopicIds(value) {
  return [...value.matchAll(/\d+/g)].map((match) => Number(match[0]));
}

function stripTicks(value) {
  const match = /`([^`]+)`/.exec(value);
  return match?.[1] ?? value.trim();
}

function parseManifest(markdown) {
  const directByTopic = new Map();
  const relatedByTopic = new Map();

  for (const line of markdown.split("\n")) {
    if (!line.startsWith("|") || line.includes("| ---")) continue;
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
    if (cells.length < 8 || cells[0] === "Old") continue;

    const entry = {
      old: cells[0],
      course: cells[1],
      currentTopics: parseTopicIds(cells[2]),
      relatedTopics: parseTopicIds(cells[3]),
      status: cells[4],
      agent: cells[5],
      file: stripTicks(cells[6]),
      note: cells[7],
    };

    for (const topicId of entry.currentTopics) {
      const values = directByTopic.get(topicId) ?? [];
      values.push(entry);
      directByTopic.set(topicId, values);
    }

    for (const topicId of entry.relatedTopics) {
      const values = relatedByTopic.get(topicId) ?? [];
      values.push(entry);
      relatedByTopic.set(topicId, values);
    }
  }

  return { directByTopic, relatedByTopic };
}

function sourceDocumentFromStudentText(text) {
  const selected = /^- Selected source: `([^`]+)`/m.exec(text);
  if (selected) return selected[1];
  const imported = /^- Source: `([^`]+)`/m.exec(text);
  if (imported) return imported[1];
  return null;
}

function extractRoutedFilePath(target) {
  const hashRoute = target.startsWith("/#/") ? target.slice(1) : target.startsWith("#/") ? target : null;
  if (hashRoute) {
    if (hashRoute.startsWith("#/file?")) {
      return new URLSearchParams(hashRoute.slice("#/file?".length)).get("path");
    }
    if (hashRoute.startsWith("#/topic/")) {
      const queryStart = hashRoute.indexOf("?");
      return queryStart === -1 ? null : new URLSearchParams(hashRoute.slice(queryStart + 1)).get("file");
    }
  }

  try {
    const url = new URL(target, "http://local");
    if (url.hash.startsWith("#/file?")) {
      return new URLSearchParams(url.hash.slice("#/file?".length)).get("path");
    }
    if (url.hash.startsWith("#/topic/")) {
      const queryStart = url.hash.indexOf("?");
      return queryStart === -1 ? null : new URLSearchParams(url.hash.slice(queryStart + 1)).get("file");
    }
    if (url.pathname === "/api/files") {
      return url.searchParams.get("path");
    }
  } catch {
    return null;
  }

  return null;
}

function extractStudentBody(text) {
  for (const marker of ["## Selected Text", "## Imported Student Notes"]) {
    const index = text.indexOf(marker);
    if (index >= 0) {
      return text.slice(index + marker.length).trim();
    }
  }
  return text.trim();
}

function resolveMarkdownTarget(sourceFile, target) {
  const routedFilePath = extractRoutedFilePath(target);
  if (routedFilePath) return routedFilePath;

  if (/^[a-z]+:/i.test(target) || target.startsWith("#")) {
    return null;
  }
  if (target.startsWith("/")) {
    return null;
  }

  const baseDir = path.dirname(path.join(workspaceRoot, sourceFile));
  return workspaceRelative(path.resolve(baseDir, target));
}

function rewriteRelativeMarkdownLinks(text, sourceFile, topicId) {
  return text.replace(/(!?\[[^\]]*\]\()([^\)\n]+)(\))/g, (full, prefix, target, suffix) => {
    const resolved = resolveMarkdownTarget(sourceFile, target.trim());
    if (!resolved) return full;
    return `${prefix}${prefix.startsWith("![") ? mediaHref(resolved) : fileHref(resolved, topicId)}${suffix}`;
  });
}

function headingMatchesTopic(heading, topicId) {
  const lower = heading.toLowerCase();
  if (!lower.includes("topic")) return false;

  for (const range of heading.matchAll(/topics?\s+(\d+)\s*-\s*(\d+)/gi)) {
    const start = Number(range[1]);
    const end = Number(range[2]);
    if (topicId >= start && topicId <= end) return true;
  }

  for (const single of heading.matchAll(/topic\s+(\d+)/gi)) {
    if (Number(single[1]) === topicId) return true;
  }

  return false;
}

function convertBacktickFilesToLinks(sectionText, readmeRelativePath, topicId) {
  const readmeDir = path.dirname(path.join(workspaceRoot, readmeRelativePath));
  return sectionText.replace(/`([^`]+)`/g, (full, rawTarget) => {
    const target = rawTarget.trim();
    if (!target || target.includes("\n")) return full;

    const candidate =
      target.startsWith("context/") || target.startsWith("progress/") || target.startsWith("config/")
        ? path.join(workspaceRoot, target)
        : path.resolve(readmeDir, target);

    try {
      if (!fsSync.statSync(candidate).isFile()) return full;
    } catch {
      return full;
    }

    const relative = workspaceRelative(candidate);
    return `[${target}](${fileHref(relative, topicId)})`;
  });
}

async function extractTopicSections(readmePath, topicId) {
  const text = await fs.readFile(readmePath, "utf8");
  const readmeRelative = workspaceRelative(readmePath);
  const lines = text.split("\n");
  const sections = [];
  let current = null;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (current) sections.push(current);
      current = { heading: line, lines: [] };
      continue;
    }
    if (current) current.lines.push(line);
  }
  if (current) sections.push(current);

  return sections
    .filter((section) => headingMatchesTopic(section.heading, topicId))
    .map((section) => convertBacktickFilesToLinks(`${section.heading}\n${section.lines.join("\n")}`.trim(), readmeRelative, topicId));
}

async function readmeCandidatesForAgent(agent) {
  const incoming = path.join(workspaceRoot, agent.contextDir, "incoming");
  const candidates = [];
  for (const filePath of await listFiles(incoming)) {
    if (path.basename(filePath) === "README.md") {
      candidates.push(filePath);
    }
  }
  return candidates;
}

async function referenceFilesForAgent(agent) {
  const referenceDir = path.join(workspaceRoot, agent.contextDir, "incoming/reference");
  return (await listFiles(referenceDir)).map(workspaceRelative);
}

function agentCourseKeys(agent) {
  return [...(agent.primaryCourses ?? []), ...(agent.sourceCourses ?? [])];
}

function topicFolderName(topicId) {
  return `topic-${String(topicId).padStart(2, "0")}`;
}

function sourceDocumentLink(sourceDocument, topicId) {
  if (!sourceDocument) return "neuvedeno";
  if (sourceDocument.startsWith("context/") || sourceDocument.startsWith("config/") || sourceDocument.startsWith("progress/")) {
    return markdownLink(sourceDocument, sourceDocument, topicId);
  }
  if (sourceDocument === "SZZ – NISY.html") {
    return markdownLink("SZZ – NISY.html", sourceDocument, topicId);
  }
  return sourceDocument;
}

async function buildStudyGuide({ topic, agent, directEntries, relatedEntries, readmeSections, referenceFiles }) {
  const directMaterials = [];
  const relatedLinks = [];

  for (const entry of directEntries) {
    const absoluteFile = path.join(workspaceRoot, entry.file);
    const text = await fs.readFile(absoluteFile, "utf8");
    directMaterials.push({
      ...entry,
      sourceDocument: sourceDocumentFromStudentText(text),
      body: rewriteRelativeMarkdownLinks(extractStudentBody(text), entry.file, topic.id),
    });
  }

  for (const entry of relatedEntries) {
    relatedLinks.push(`- ${markdownLink(entry.file, path.basename(entry.file), topic.id)}: ${entry.note}`);
  }

  const sourceLines = [];
  if (directMaterials.length) {
    for (const material of directMaterials) {
      sourceLines.push(`- Aktivní studentský soubor: ${markdownLink(material.file, path.basename(material.file), topic.id)}`);
      sourceLines.push(`- Původní studentský zdroj: ${sourceDocumentLink(material.sourceDocument, topic.id)}`);
    }
  } else {
    sourceLines.push("- Přímý studentský soubor pro tuto aktuální otázku není v manifestu dostupný.");
  }

  sourceLines.push(
    "- Globální výběr studentských zdrojů: " + markdownLink("context/shared/incoming/student-source-selection.md", "student-source-selection.md", topic.id),
  );
  sourceLines.push(
    "- Manifest studentských materiálů: " + markdownLink("context/shared/incoming/student-materials/manifest.md", "student-materials manifest", topic.id),
  );

  if (referenceFiles.length) {
    sourceLines.push(...referenceFiles.map((file) => `- Referenční soubor: ${markdownLink(file, path.basename(file), topic.id)}`));
  }

  const localSections = readmeSections.length
    ? readmeSections.join("\n\n")
    : "Lokální README mapy neobsahují přímou sekci pro toto číslo otázky. Použij obecné zdrojové mapy a dotčeného agenta.";

  const mappingNotes = directEntries.length
    ? directEntries.map((entry) => `- ${entry.status}: ${entry.note}`).join("\n")
    : "- Bez přímé studentské kostry; začni z lokálních materiálů a doplň vlastní stručnou skeleton odpověď po prvním průchodu.";

  const studentBody = directMaterials.length
    ? directMaterials.map((material) => `### Studentská kostra: old-${material.old}\n\n${material.body}`).join("\n\n")
    : "Tahle otázka nemá přímý studentský text. Níže uvedené lokální materiály jsou hlavní zdroj pro první ruční shrnutí.";

  const relatedSection = relatedLinks.length ? `\n\n## Související Studentské Materiály\n\n${relatedLinks.join("\n")}` : "";

  return `# Topic ${String(topic.id).padStart(2, "0")} Study Guide

- Otázka: ${topic.title}
- Primary agent: ${agent?.name ?? topic.primaryAgent}
- Primary courses: ${topic.primaryCourses.join(", ") || "neuvedeno"}
- Support courses: ${topic.supportCourses.join(", ") || "žádné"}
- Generated from: studentské materiály + lokální mapy zdrojů v \`context/\`

## Zdrojové Odkazy

${sourceLines.join("\n")}

## Doplnění Z Lokálních Materiálů

${mappingNotes}

${localSections}
${relatedSection}

## Studentská Kostra

${studentBody}
`;
}

async function main() {
  const [topicsConfig, manifestMarkdown] = await Promise.all([fs.readFile(topicsConfigPath, "utf8").then(JSON.parse), fs.readFile(manifestPath, "utf8")]);
  const { directByTopic, relatedByTopic } = parseManifest(manifestMarkdown);
  const agentBySlug = new Map(topicsConfig.agents.map((agent) => [agent.slug, agent]));
  const agentsByCourse = new Map();

  for (const agent of topicsConfig.agents) {
    for (const course of agentCourseKeys(agent)) {
      const values = agentsByCourse.get(course) ?? [];
      values.push(agent);
      agentsByCourse.set(course, values);
    }
  }

  const readmeCache = new Map();
  const referenceCache = new Map();

  async function readmes(agent) {
    if (!readmeCache.has(agent.slug)) {
      readmeCache.set(agent.slug, await readmeCandidatesForAgent(agent));
    }
    return readmeCache.get(agent.slug);
  }

  async function references(agent) {
    if (!referenceCache.has(agent.slug)) {
      referenceCache.set(agent.slug, await referenceFilesForAgent(agent));
    }
    return referenceCache.get(agent.slug);
  }

  let written = 0;
  for (const topic of topicsConfig.topics) {
    const agent = agentBySlug.get(topic.primaryAgent);
    const relatedAgents = new Map();
    if (agent) relatedAgents.set(agent.slug, agent);
    for (const course of topic.supportCourses) {
      for (const supportAgent of agentsByCourse.get(course) ?? []) {
        relatedAgents.set(supportAgent.slug, supportAgent);
      }
    }

    const readmeSections = [];
    const sourceReadmes = [];
    for (const sourceAgent of relatedAgents.values()) {
      for (const readmePath of await readmes(sourceAgent)) {
        const sections = await extractTopicSections(readmePath, topic.id);
        if (sections.length) {
          const relative = workspaceRelative(readmePath);
          sourceReadmes.push(`- Source map: ${markdownLink(relative, relative, topic.id)}`);
          readmeSections.push(...sections);
        }
      }
    }

    if (sourceReadmes.length) {
      readmeSections.unshift(`### Lokální README Mapy\n\n${[...new Set(sourceReadmes)].join("\n")}`);
    }

    const referenceFiles = agent ? await references(agent) : [];
    const study = await buildStudyGuide({
      topic,
      agent,
      directEntries: directByTopic.get(topic.id) ?? [],
      relatedEntries: relatedByTopic.get(topic.id) ?? [],
      readmeSections,
      referenceFiles,
    });

    const folderPath = path.join(questionsRoot, topicFolderName(topic.id));
    await fs.mkdir(folderPath, { recursive: true });
    await fs.writeFile(path.join(folderPath, "study.md"), study, "utf8");
    written += 1;
  }

  console.log(`Generated ${written} study guides.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
