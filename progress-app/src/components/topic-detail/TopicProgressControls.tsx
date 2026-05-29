import { Plus, Trash2 } from "lucide-react";
import { normalizeStatus } from "../../lib/constants";
import type { ProgressPatch, TopicRow } from "../../types";

interface TopicProgressControlsProps {
  topic: TopicRow;
  savingId: number | null;
  onPatchTopic: (id: number, patch: ProgressPatch) => Promise<void>;
  onReviewTopic: () => Promise<void>;
}

export function TopicProgressControls({ topic, savingId, onPatchTopic, onReviewTopic }: TopicProgressControlsProps) {
  const isRead = normalizeStatus(topic.progress.status) === "read";
  const isSaving = savingId === topic.id;
  const hasReviewData = topic.progress.repetitions > 0 || Boolean(topic.progress.lastReviewed || topic.progress.nextReview);

  const clearReviews = () => {
    void onPatchTopic(topic.id, { repetitions: 0, lastReviewed: null, nextReview: null });
  };

  return (
    <div className="progress-control-row">
      <button
        type="button"
        className={isRead ? "status-toggle active" : "status-toggle"}
        onClick={() => void onPatchTopic(topic.id, { status: isRead ? "todo" : "read" })}
        aria-pressed={isRead}
        aria-label={isRead ? "Status Přečteno, kliknutím vrátíš na Todo" : "Status Todo, kliknutím označíš jako Přečteno"}
      >
        <span className="status-toggle-highlight" aria-hidden="true" />
        <span className="status-toggle-option todo">Todo</span>
        <span className="status-toggle-option read">Přečteno</span>
      </button>

      <div className="review-panel" aria-label="Opakování">
        <div className="review-actions">
          <button type="button" className="action-button" onClick={() => void onReviewTopic()} disabled={isSaving}>
            <Plus aria-hidden="true" /> Review +1
          </button>
          <button
            type="button"
            className="action-button review-clear-button"
            onClick={clearReviews}
            disabled={isSaving || !hasReviewData}
            title="Vymazat opakování"
            aria-label="Vymazat opakování"
          >
            <Trash2 aria-hidden="true" /> Vymazat
          </button>
          <span className="review-count">{topic.progress.repetitions} opakování</span>
        </div>
        <div className="review-meta">
          <span>Naposledy: {topic.progress.lastReviewed ?? "n/a"}</span>
          <span>Další: {topic.progress.nextReview ?? "n/a"}</span>
        </div>
      </div>
    </div>
  );
}
