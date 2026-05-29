import type { ProgressTopic, TopicRow } from "../types";

export const reviewConfidenceLimit = 3;

export function emptyProgress(id: number, agent: string): ProgressTopic {
  return { id, agent, status: "todo", confidence: 0, repetitions: 0, lastReviewed: null, nextReview: null };
}

export function needsReview(topic: TopicRow) {
  return topic.progress.confidence < reviewConfidenceLimit;
}
