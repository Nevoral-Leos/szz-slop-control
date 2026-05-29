import { useEffect, useRef, useState } from "react";
import { RefreshCcw } from "lucide-react";

interface PdfViewerProps {
  filePath: string;
}

interface PdfPageManifest {
  pageCount: number;
  pages: Array<{ page: number; href: string }>;
}

function encodeFilePath(relativePath: string) {
  return encodeURIComponent(relativePath).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
}

export function PdfViewer({ filePath }: PdfViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [manifest, setManifest] = useState<PdfPageManifest | null>(null);
  const [loadedPages, setLoadedPages] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setManifest(null);
    setLoadedPages(0);
    setError(null);

    fetch(`/api/pdf-pages?path=${encodeFilePath(filePath)}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error((await response.text()) || response.statusText);
        return response.json() as Promise<PdfPageManifest>;
      })
      .then(setManifest)
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Nepodařilo se načíst PDF");
      });

    return () => controller.abort();
  }, [filePath]);

  return (
    <div className="pdf-viewer" aria-label={`PDF ${filePath}`}>
      {error ? <div className="error-bar">{error}</div> : null}
      {!error && (!manifest || loadedPages < manifest.pageCount) ? (
        <div className="pdf-viewer-status">
          <RefreshCcw aria-hidden="true" /> {manifest ? `Načítám stránky ${loadedPages}/${manifest.pageCount}` : "Načítám PDF"}
        </div>
      ) : null}
      <div className="pdf-page-list" ref={containerRef}>
        {manifest?.pages.map((page) => (
          <figure className="pdf-page" key={page.page}>
            <img
              className="pdf-page-image"
              src={page.href}
              alt={`Strana ${page.page}`}
              loading={page.page <= 2 ? "eager" : "lazy"}
              onLoad={() => setLoadedPages((current) => Math.min(manifest.pageCount, current + 1))}
            />
            <figcaption>Strana {page.page}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
