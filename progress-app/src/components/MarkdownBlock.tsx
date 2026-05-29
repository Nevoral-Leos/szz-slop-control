import type { MouseEvent } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "../styles/markdown.css";

interface MarkdownBlockProps {
  content: string;
  sourcePath?: string;
  viewerContextTopicId?: number;
}

function encodeFilePath(relativePath: string) {
  return encodeURIComponent(relativePath).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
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

function decodePathSegment(value: string) {
  try {
    return decodeURI(value);
  } catch {
    return value;
  }
}

function mediaFileUrl(filePath: string) {
  return `/api/files?path=${encodeFilePath(filePath)}`;
}

function topicFileViewerUrl(topicId: number, filePath: string) {
  return `/#/topic/${topicId}?file=${encodeFilePath(filePath)}`;
}

function extractViewerFilePath(target: string | undefined) {
  if (!target) return null;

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

function resolveMarkdownUrl(target: string | undefined, sourcePath: string | undefined, kind: "link" | "media") {
  if (!target) return target;
  if (target.startsWith("/api/files")) return target;
  if (!sourcePath) return target;
  if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("#") || target.startsWith("/")) {
    return target;
  }

  const hashStart = target.indexOf("#");
  const withoutHash = hashStart === -1 ? target : target.slice(0, hashStart);
  const hash = hashStart === -1 ? "" : target.slice(hashStart);
  const queryStart = withoutHash.indexOf("?");
  const pathname = queryStart === -1 ? withoutHash : withoutHash.slice(0, queryStart);
  const query = queryStart === -1 ? "" : withoutHash.slice(queryStart);
  const baseDir = sourcePath.split("/").slice(0, -1).join("/");
  const resolvedPath = normalizeWorkspacePath(`${baseDir}/${decodePathSegment(pathname)}`);

  if (kind === "link") {
    return mediaFileUrl(resolvedPath);
  }

  return `/api/files?path=${encodeFilePath(resolvedPath)}${query ? `&${query.slice(1)}` : ""}${hash}`;
}

function resolveMarkdownMediaUrl(target: string | undefined, sourcePath: string | undefined) {
  const resolved = resolveMarkdownUrl(target, sourcePath, "media");
  const localFilePath = extractViewerFilePath(resolved);
  return localFilePath ? mediaFileUrl(localFilePath) : resolved;
}

export function MarkdownBlock({ content, sourcePath, viewerContextTopicId }: MarkdownBlockProps) {
  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => {
            const resolvedHref = resolveMarkdownUrl(href, sourcePath, "link");
            const localFilePath = extractViewerFilePath(resolvedHref);
            const finalHref = viewerContextTopicId && localFilePath ? topicFileViewerUrl(viewerContextTopicId, localFilePath) : resolvedHref;
            const opensNewTab = finalHref?.startsWith("/api/files");
            const routeInCurrentPanel = Boolean(viewerContextTopicId && localFilePath && finalHref);
            const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
              if (!routeInCurrentPanel || !finalHref) return;
              if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;

              event.preventDefault();
              window.location.hash = finalHref.startsWith("/#") ? finalHref.slice(1) : finalHref;
            };

            return (
              <a href={finalHref} onClick={handleClick} target={opensNewTab ? "_blank" : undefined} rel={opensNewTab ? "noreferrer" : undefined}>
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => <img src={resolveMarkdownMediaUrl(src, sourcePath)} alt={alt ?? ""} loading="lazy" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
