export function parseTopicRoute() {
  const match = /^#\/topic\/(\d+)(?:\?(.*))?$/.exec(window.location.hash);
  if (!match) return { topicId: null, filePath: null };

  const params = new URLSearchParams(match[2] ?? "");
  return { topicId: Number(match[1]), filePath: params.get("file") };
}

export function parseTopicHash() {
  return parseTopicRoute().topicId;
}
