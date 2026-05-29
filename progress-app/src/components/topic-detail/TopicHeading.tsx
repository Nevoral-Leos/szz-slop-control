import { ArrowLeft } from "lucide-react";
import type { TopicRow } from "../../types";

interface TopicHeadingProps {
  topic: TopicRow;
  isTopicPage: boolean;
  onCloseTopicPage: () => void;
}

export function TopicHeading({ topic, isTopicPage, onCloseTopicPage }: TopicHeadingProps) {
  return (
    <div className={isTopicPage ? "detail-heading topic-detail-heading" : "detail-heading"}>
      {isTopicPage && (
        <button type="button" className="icon-button" onClick={onCloseTopicPage} title="Zpět na přehled" aria-label="Zpět na přehled">
          <ArrowLeft aria-hidden="true" />
        </button>
      )}
      <span className="topic-number">#{topic.id}</span>
      <div>
        <h2>{topic.title}</h2>
        <p>{topic.agent?.name ?? topic.primaryAgent}</p>
      </div>
    </div>
  );
}
