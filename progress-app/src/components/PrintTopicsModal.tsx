import { Printer, X } from "lucide-react";
import { useMemo, useState } from "react";
import "../styles/print-modal.css";
import type { TopicRow } from "../types";

interface PrintTopicsModalProps {
  isOpen: boolean;
  topics: TopicRow[];
  filteredTopics: TopicRow[];
  isPrinting: boolean;
  onClose: () => void;
  onPrint: (topicIds: number[], includeAgentEntries: boolean) => void;
}

type PrintMode = "filtered" | "range" | "specific";

export function PrintTopicsModal({ isOpen, topics, filteredTopics, isPrinting, onClose, onPrint }: PrintTopicsModalProps) {
  const [includeAgentEntries, setIncludeAgentEntries] = useState(false);
  const [mode, setMode] = useState<PrintMode>("filtered");
  const [rangeFrom, setRangeFrom] = useState(1);
  const [rangeTo, setRangeTo] = useState(62);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());

  const sortedTopics = useMemo(() => [...topics].sort((a, b) => a.id - b.id), [topics]);
  const filteredIds = useMemo(() => filteredTopics.map((topic) => topic.id).sort((a, b) => a - b), [filteredTopics]);
  const rangeIds = useMemo(
    () => sortedTopics.filter((topic) => topic.id >= Math.min(rangeFrom, rangeTo) && topic.id <= Math.max(rangeFrom, rangeTo)).map((topic) => topic.id),
    [rangeFrom, rangeTo, sortedTopics],
  );
  const specificIds = useMemo(() => [...selectedIds].sort((a, b) => a - b), [selectedIds]);
  const selectedPrintIds = mode === "filtered" ? filteredIds : mode === "range" ? rangeIds : specificIds;

  if (!isOpen) return null;

  const toggleTopic = (topicId: number) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="print-modal" role="dialog" aria-modal="true" aria-label="Tisk více otázek">
        <div className="modal-heading">
          <div>
            <strong>Tisk více otázek</strong>
            <p>{selectedPrintIds.length} vybraných otázek</p>
          </div>
          <button type="button" className="icon-button" onClick={onClose} title="Zavřít" aria-label="Zavřít tiskové okno">
            <X aria-hidden="true" />
          </button>
        </div>

        <label className="modal-checkbox">
          <input type="checkbox" checked={includeAgentEntries} onChange={(event) => setIncludeAgentEntries(event.target.checked)} />
          Tisknout včetně agent entries
        </label>

        <div className="modal-tabs" role="group" aria-label="Režim výběru otázek">
          <button type="button" className={mode === "filtered" ? "active" : ""} onClick={() => setMode("filtered")}>
            Aktuální filtr
          </button>
          <button type="button" className={mode === "range" ? "active" : ""} onClick={() => setMode("range")}>
            Rozsah
          </button>
          <button type="button" className={mode === "specific" ? "active" : ""} onClick={() => setMode("specific")}>
            Vybrat
          </button>
        </div>

        {mode === "filtered" && <p className="modal-help">Vytisknou se otázky, které jsou teď viditelné přes filtry v levém panelu.</p>}

        {mode === "range" && (
          <div className="range-grid">
            <label>
              Od
              <input type="number" min="1" max="62" value={rangeFrom} onChange={(event) => setRangeFrom(Number(event.target.value))} />
            </label>
            <label>
              Do
              <input type="number" min="1" max="62" value={rangeTo} onChange={(event) => setRangeTo(Number(event.target.value))} />
            </label>
          </div>
        )}

        {mode === "specific" && (
          <div className="topic-pick-grid" aria-label="Vybrat konkrétní otázky">
            {sortedTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                className={selectedIds.has(topic.id) ? "active" : ""}
                onClick={() => toggleTopic(topic.id)}
                title={topic.title}
              >
                {topic.id}
              </button>
            ))}
          </div>
        )}

        <div className="modal-actions">
          <button type="button" className="action-button secondary compact" onClick={onClose} disabled={isPrinting}>
            Zrušit
          </button>
          <button
            type="button"
            className="action-button compact"
            onClick={() => onPrint(selectedPrintIds, includeAgentEntries)}
            disabled={isPrinting || !selectedPrintIds.length}
          >
            <Printer aria-hidden="true" /> {isPrinting ? "Připravuju" : "Tisknout"}
          </button>
        </div>
      </section>
    </div>
  );
}
