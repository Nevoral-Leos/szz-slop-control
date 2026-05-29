import { useEffect, useState } from "react";
import { Eye, FileText, RefreshCcw, X } from "lucide-react";
import "../styles/source-viewer.css";
import { MarkdownBlock } from "./MarkdownBlock";
import { PdfViewer } from "./PdfViewer";

interface FileViewerProps {
  filePath: string;
  onClose?: () => void;
  viewerContextTopicId?: number;
}

function encodeFilePath(relativePath: string) {
  return encodeURIComponent(relativePath).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
}

function apiFileHref(relativePath: string) {
  return `/api/files?path=${encodeFilePath(relativePath)}`;
}

function isMarkdownFilePath(filePath: string) {
  return /\.(md|markdown)$/i.test(filePath);
}

function isImageFilePath(filePath: string) {
  return /\.(apng|avif|gif|jpe?g|png|svg|webp)$/i.test(filePath);
}

function isPdfFilePath(filePath: string) {
  return /\.pdf$/i.test(filePath);
}

export function FileViewer({ filePath, onClose, viewerContextTopicId }: FileViewerProps) {
  const [content, setContent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRawView, setIsRawView] = useState(false);
  const fileHref = apiFileHref(filePath);
  const isMarkdown = isMarkdownFilePath(filePath);
  const isImage = isImageFilePath(filePath);
  const isPdf = isPdfFilePath(filePath);

  useEffect(() => {
    if (!isMarkdown) {
      setContent(null);
      setError(null);
      setIsRawView(false);
      return;
    }

    const controller = new AbortController();
    setContent(null);
    setError(null);
    setIsRawView(false);

    fetch(fileHref, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error((await response.text()) || response.statusText);
        return response.text();
      })
      .then(setContent)
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Nepodařilo se načíst Markdown soubor");
      });

    return () => controller.abort();
  }, [fileHref, isMarkdown]);

  const viewerBody = () => {
    if (isMarkdown) {
      if (content === null && !error) {
        return (
          <div className="file-viewer-loading">
            <RefreshCcw aria-hidden="true" /> Načítám Markdown
          </div>
        );
      }
      if (content === null) return null;
      return isRawView ? (
        <pre className="raw-markdown-view">
          <code>{content}</code>
        </pre>
      ) : (
        <MarkdownBlock content={content} sourcePath={filePath} viewerContextTopicId={viewerContextTopicId} />
      );
    }

    if (isImage) {
      return (
        <div className="source-media-box">
          <img src={fileHref} alt={filePath} />
        </div>
      );
    }

    if (isPdf) {
      return <PdfViewer filePath={filePath} />;
    }

    return <iframe className="source-file-frame" src={fileHref} title={filePath} />;
  };

  const viewer = (
    <>
      <div className="file-viewer-bar">
        <button type="button" className="action-button" onClick={onClose}>
          <X aria-hidden="true" /> Zavřít zdroj
        </button>
        {isMarkdown ? (
          <div className="file-viewer-mode" role="group" aria-label="Zobrazení zdroje">
            <button
              type="button"
              className={isRawView ? "action-button secondary" : "action-button secondary active"}
              aria-pressed={!isRawView}
              onClick={() => setIsRawView(false)}
            >
              <Eye aria-hidden="true" /> Náhled
            </button>
            <button
              type="button"
              className={isRawView ? "action-button secondary active" : "action-button secondary"}
              aria-pressed={isRawView}
              onClick={() => setIsRawView(true)}
            >
              <FileText aria-hidden="true" /> Originál
            </button>
          </div>
        ) : null}
      </div>
      <article className="source-viewer-card">
        <p className="file-viewer-path">{filePath}</p>
        {error ? <div className="error-bar">{error}</div> : null}
        {viewerBody()}
      </article>
    </>
  );

  return <section className="embedded-file-viewer">{viewer}</section>;
}
