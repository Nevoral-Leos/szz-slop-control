import type { ProgressPatch, TopicRow } from "../../types";

interface ConfidenceControlProps {
  topic: TopicRow;
  onPatchTopic: (id: number, patch: ProgressPatch) => Promise<void>;
}

export function ConfidenceControl({ topic, onPatchTopic }: ConfidenceControlProps) {
  return (
    <div className="confidence-control">
      <div className="field-row">
        <span>Confidence</span>
        <strong>{topic.progress.confidence}/5</strong>
      </div>
      <input
        type="range"
        min="0"
        max="5"
        step="1"
        value={topic.progress.confidence}
        onChange={(event) => void onPatchTopic(topic.id, { confidence: Number(event.target.value) })}
      />
    </div>
  );
}
