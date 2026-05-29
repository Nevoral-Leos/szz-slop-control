import { normalizeStatus, statusLabel } from "../lib/constants";
import "../styles/topic-table.css";
import type { TopicRow } from "../types";

interface TopicTableProps {
  topics: TopicRow[];
  selectedTopicId: number | null;
  onSelectTopic: (topicId: number) => void;
}

export function TopicTable({ topics, selectedTopicId, onSelectTopic }: TopicTableProps) {
  return (
    <div className="topic-list">
      {topics.map((topic) => (
        <button
          key={topic.id}
          type="button"
          className={selectedTopicId === topic.id ? "topic-row active" : "topic-row"}
          onClick={() => onSelectTopic(topic.id)}
        >
          <span className="topic-id">{topic.id}</span>
          <span className="topic-title">{topic.title}</span>
          <span className="agent-tag">{topic.agent?.primaryCourses.join("/") ?? topic.primaryAgent}</span>
          <span className={`status-badge ${normalizeStatus(topic.progress.status)}`}>{statusLabel(topic.progress.status)}</span>
          <span className="confidence-dots" aria-label={`Confidence ${topic.progress.confidence} z 5`}>
            {Array.from({ length: 5 }, (_, i) => (
              <i key={i} className={i < topic.progress.confidence ? "filled" : ""} />
            ))}
          </span>
          <span className="topic-reps">{topic.progress.repetitions}x</span>
        </button>
      ))}
    </div>
  );
}
