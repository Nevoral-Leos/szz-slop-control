import { RefreshCcw } from "lucide-react";
import { MarkdownBlock } from "../MarkdownBlock";

interface TopicMarkdownPanelProps {
  className: string;
  title: string;
  path: string;
  helperText: string;
  refreshLabel: string;
  isBusy: boolean;
  onRefresh: () => void | Promise<void>;
  content: string | undefined;
  emptyText: string;
  loadingText: string;
  topicId: number;
  readerClassName?: string;
}

export function TopicMarkdownPanel({
  className,
  title,
  path,
  helperText,
  refreshLabel,
  isBusy,
  onRefresh,
  content,
  emptyText,
  loadingText,
  topicId,
  readerClassName,
}: TopicMarkdownPanelProps) {
  return (
    <div className={className}>
      <div className="field-row">
        <strong>{title}</strong>
        <span>{path}</span>
      </div>
      <p className="helper-text">{helperText}</p>
      <button type="button" className="action-button secondary" onClick={() => void onRefresh()} disabled={isBusy}>
        <RefreshCcw aria-hidden="true" /> {refreshLabel}
      </button>
      <div className={readerClassName ? `log-reader ${readerClassName}` : "log-reader"}>
        {isBusy ? (
          <p className="empty-chat">{loadingText}</p>
        ) : content?.trim() ? (
          <MarkdownBlock content={content} viewerContextTopicId={topicId} />
        ) : (
          <p className="empty-chat">{emptyText}</p>
        )}
      </div>
    </div>
  );
}
