import type { TopicRow } from "../types";

export type PrintableStudyItem = {
  topic: TopicRow;
  studyContent: string;
  studyPath?: string;
  agentLogContent?: string;
  agentLogPath?: string;
};

const studentSkeletonHeading = /^##\s+Studentská Kostra\s*$/im;
const entriesHeading = /^##\s+Entries\s*$/im;

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function encodeRouteComponent(value: string) {
  return encodeURIComponent(value).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
}

function normalizeWorkspacePath(value: string) {
  const normalized: string[] = [];
  for (const segment of value.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") {
      normalized.pop();
      continue;
    }
    normalized.push(segment);
  }
  return normalized.join("/");
}

function resolvePrintMediaUrl(target: string, sourcePath: string | undefined) {
  if (/^(https?:|data:|blob:)/i.test(target) || target.startsWith("/api/files")) return target;
  if (target.startsWith("/")) return target;
  if (!sourcePath) return target;

  const hashStart = target.indexOf("#");
  const withoutHash = hashStart === -1 ? target : target.slice(0, hashStart);
  const hash = hashStart === -1 ? "" : target.slice(hashStart);
  const queryStart = withoutHash.indexOf("?");
  const pathname = queryStart === -1 ? withoutHash : withoutHash.slice(0, queryStart);
  const query = queryStart === -1 ? "" : withoutHash.slice(queryStart);
  const baseDir = sourcePath.split("/").slice(0, -1).join("/");
  const resolvedPath = normalizeWorkspacePath(`${baseDir}/${pathname}`);
  return `/api/files?path=${encodeRouteComponent(resolvedPath)}${query ? `&${query.slice(1)}` : ""}${hash}`;
}

function inlineMarkdown(value: string, sourcePath?: string) {
  const images: string[] = [];
  const withoutImages = value.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_match, alt: string, src: string) => {
    const token = `@@SZZ_PRINT_IMAGE_${images.length}@@`;
    images.push(`<span class="print-image"><img src="${escapeHtml(resolvePrintMediaUrl(src, sourcePath))}" alt="${escapeHtml(alt)}" /></span>`);
    return token;
  });

  return escapeHtml(withoutImages)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/@@SZZ_PRINT_IMAGE_(\d+)@@/g, (_match, index: string) => images[Number(index)] ?? "");
}

function extractStudyBody(markdown: string) {
  const skeleton = studentSkeletonHeading.exec(markdown);
  if (skeleton) {
    return markdown.slice(skeleton.index + skeleton[0].length).trim();
  }

  const firstUsefulHeading = /^##\s+(Topic|Support|Scope|Minute Prep|Deep Answer|Studentská Kostra)\b.*$/im.exec(markdown);
  return (firstUsefulHeading ? markdown.slice(firstUsefulHeading.index) : markdown).trim();
}

function extractAgentEntries(markdown: string | undefined) {
  if (!markdown?.trim()) return "";
  const entries = entriesHeading.exec(markdown);
  return (entries ? markdown.slice(entries.index + entries[0].length) : markdown).trim();
}

function markdownToHtml(markdown: string, sourcePath?: string) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let paragraph: string[] = [];
  let listOpen = false;
  let codeOpen = false;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html.push(`<p>${inlineMarkdown(paragraph.join(" "), sourcePath)}</p>`);
    paragraph = [];
  };

  const closeList = () => {
    if (!listOpen) return;
    html.push("</ul>");
    listOpen = false;
  };

  for (const line of lines) {
    if (/^```/.test(line)) {
      flushParagraph();
      closeList();
      if (codeOpen) {
        html.push("</code></pre>");
        codeOpen = false;
      } else {
        html.push("<pre><code>");
        codeOpen = true;
      }
      continue;
    }

    if (codeOpen) {
      html.push(escapeHtml(line));
      continue;
    }

    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    if (heading) {
      flushParagraph();
      closeList();
      const level = Math.min(heading[1].length + 1, 4);
      html.push(`<h${level}>${inlineMarkdown(heading[2], sourcePath)}</h${level}>`);
      continue;
    }

    const item = /^\s*-\s+(.+)$/.exec(line);
    if (item) {
      flushParagraph();
      if (!listOpen) {
        html.push("<ul>");
        listOpen = true;
      }
      html.push(`<li>${inlineMarkdown(item[1], sourcePath)}</li>`);
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      closeList();
      continue;
    }

    paragraph.push(line.trim());
  }

  flushParagraph();
  closeList();
  if (codeOpen) html.push("</code></pre>");
  return html.join("\n");
}

function printableItemHtml(item: PrintableStudyItem, includeAgentEntries: boolean) {
  const body = extractStudyBody(item.studyContent);
  const agentEntries = includeAgentEntries ? extractAgentEntries(item.agentLogContent) : "";
  return `
    <article class="topic-print">
      <h1>${item.topic.id}. ${escapeHtml(item.topic.title)}</h1>
      <p class="topic-agent">${escapeHtml(item.topic.agent?.name ?? item.topic.primaryAgent)}</p>
      <section>${markdownToHtml(body || "Bez studentské kostry.", item.studyPath)}</section>
      ${agentEntries ? `<section class="agent-entries"><h2>Agent log</h2>${markdownToHtml(agentEntries, item.agentLogPath)}</section>` : ""}
    </article>
  `;
}

const printStyles = `
  :root { color: #111827; font: 13px/1.45 Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
  body { margin: 24px; }
  .topic-print { break-after: page; max-width: 780px; margin: 0 auto; }
  .topic-print:last-child { break-after: auto; }
  h1 { font-size: 22px; line-height: 1.2; margin: 0 0 4px; }
  h2 { font-size: 17px; margin: 18px 0 8px; }
  h3 { font-size: 15px; margin: 14px 0 6px; }
  h4 { font-size: 13px; margin: 12px 0 4px; }
  p { margin: 0 0 8px; }
  ul { margin: 0 0 8px; padding-left: 20px; }
  li + li { margin-top: 3px; }
  code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; }
  pre { border: 1px solid #d1d5db; border-radius: 6px; padding: 8px; white-space: pre-wrap; }
  img { display: block; max-width: 100%; max-height: 240mm; margin: 8px auto 12px; break-inside: avoid; page-break-inside: avoid; object-fit: contain; }
  .print-image { display: block; margin: 8px auto 12px; break-inside: avoid; break-inside: avoid-page; page-break-inside: avoid; }
  .print-image img { margin: 0 auto; }
  p:has(.print-image) { break-inside: avoid; page-break-inside: avoid; }
  .topic-agent { color: #6b7280; margin-bottom: 14px; }
  .print-actions { position: sticky; top: 0; z-index: 2; display: flex; justify-content: flex-end; padding: 0 0 10px; background: white; }
  .print-actions button { min-height: 36px; padding: 0 12px; border: 1px solid #d1d5db; border-radius: 6px; background: #f9fafb; color: #111827; font: inherit; font-weight: 700; }
  .agent-entries { border-top: 1px solid #d1d5db; margin-top: 20px; padding-top: 12px; }
  @media print { .print-actions { display: none; } }
  @page { margin: 16mm; }
`;

function printablePayload(items: PrintableStudyItem[], includeAgentEntries: boolean) {
  return {
    title: "SZZ tisk",
    styles: printStyles,
    body: items.map((item) => printableItemHtml(item, includeAgentEntries)).join("\n"),
  };
}

function sendPrintPayload(printWindow: Window, payload: ReturnType<typeof printablePayload>) {
  const send = () => {
    if (printWindow.closed) return;
    printWindow.postMessage({ type: "szz-print-payload", payload }, window.location.origin);
  };

  printWindow.addEventListener("load", send, { once: true });
  window.setTimeout(send, 100);
  window.setTimeout(send, 400);
  window.setTimeout(send, 900);
}

export function openPrintWindow() {
  const printWindow = window.open("/print.html", "_blank");
  if (!printWindow) {
    window.alert("Prohlížeč zablokoval tiskové okno.");
    return null;
  }
  return printWindow;
}

export function printStudyMaterials(items: PrintableStudyItem[], includeAgentEntries: boolean, printWindow = openPrintWindow()) {
  if (!printWindow) return;
  sendPrintPayload(printWindow, printablePayload(items, includeAgentEntries));
}
