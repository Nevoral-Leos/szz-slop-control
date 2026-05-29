export const statusOptions = [
  { value: "todo", label: "Todo" },
  { value: "read", label: "Přečteno" },
] as const;

export function normalizeStatus(status: string) {
  return status === "todo" ? "todo" : "read";
}

export const viewModes = [
  { value: "topics", label: "Témata" },
  { value: "agents", label: "Agenti" },
] as const;

export type ViewMode = (typeof viewModes)[number]["value"];

export function statusLabel(status: string) {
  return statusOptions.find((o) => o.value === normalizeStatus(status))?.label ?? status;
}
