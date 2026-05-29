import { ListFilter, Printer, Search, Shuffle } from "lucide-react";
import "../styles/sidebar.css";
import { statusOptions, viewModes, type ViewMode } from "../lib/constants";
import type { AppState, TopicRow } from "../types";

interface SidebarProps {
  view: ViewMode;
  setView: (v: ViewMode) => void;
  search: string;
  setSearch: (v: string) => void;
  agentFilter: string;
  setAgentFilter: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  reviewFilter: boolean;
  setReviewFilter: (v: boolean) => void;
  noReviewFilter: boolean;
  setNoReviewFilter: (v: boolean) => void;
  reviewCount: number;
  reviewConfidenceLimit: number;
  noReviewCount: number;
  onRandomWeakTopic: () => void;
  onOpenPrintModal: () => void;
  primaryAgents: AppState["topicsConfig"]["agents"];
  topics: TopicRow[];
  materialByAgent: Map<string, AppState["materialStats"][number]>;
}

export function Sidebar({
  view,
  setView,
  search,
  setSearch,
  agentFilter,
  setAgentFilter,
  statusFilter,
  setStatusFilter,
  reviewFilter,
  setReviewFilter,
  noReviewFilter,
  setNoReviewFilter,
  reviewCount,
  reviewConfidenceLimit,
  noReviewCount,
  onRandomWeakTopic,
  onOpenPrintModal,
  primaryAgents,
  topics,
  materialByAgent,
}: SidebarProps) {
  return (
    <section className="filter-bar" aria-label="Filtry témat">
      <nav className="view-tabs sidebar-view-tabs" aria-label="Přepnutí přehledu">
        {viewModes.map((mode) => (
          <button key={mode.value} type="button" className={view === mode.value ? "active" : ""} onClick={() => setView(mode.value)}>
            {mode.label}
          </button>
        ))}
      </nav>
      <label className="search-field">
        <Search aria-hidden="true" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Téma, agent, číslo" />
      </label>
      <div className="filter-group" aria-label="Status">
        <span>Status</span>
        <div className="filter-button-grid">
          <button type="button" className={statusFilter === "all" ? "filter-chip active" : "filter-chip"} onClick={() => setStatusFilter("all")}>
            Vše
          </button>
          {statusOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={statusFilter === opt.value ? "filter-chip active" : "filter-chip"}
              onClick={() => setStatusFilter(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={reviewFilter ? "review-filter active" : "review-filter"}
        onClick={() => setReviewFilter(!reviewFilter)}
        aria-pressed={reviewFilter}
        aria-label={`K zopakování, confidence menší než ${reviewConfidenceLimit}, ${reviewCount} témat`}
      >
        <ListFilter aria-hidden="true" />
        <span>K zopakování</span>
        <small>
          conf &lt; {reviewConfidenceLimit} · {reviewCount}
        </small>
      </button>
      <button
        type="button"
        className="review-filter"
        onClick={onRandomWeakTopic}
        disabled={reviewCount === 0}
        aria-label={`Random slabá otázka, confidence menší než ${reviewConfidenceLimit}`}
      >
        <Shuffle aria-hidden="true" />
        <span>Random slabá otázka</span>
        <small>conf &lt; {reviewConfidenceLimit}</small>
      </button>
      <button
        type="button"
        className={noReviewFilter ? "review-filter active" : "review-filter"}
        onClick={() => setNoReviewFilter(!noReviewFilter)}
        aria-pressed={noReviewFilter}
        aria-label={`Bez opakování, ${noReviewCount} témat`}
      >
        <ListFilter aria-hidden="true" />
        <span>Bez opakování</span>
        <small>{noReviewCount} témat</small>
      </button>
      <button type="button" className="review-filter" onClick={onOpenPrintModal} aria-label="Tisk více otázek podle filtrů">
        <Printer aria-hidden="true" />
        <span>Tisk více otázek</span>
        <small>filtr · rozsah · výběr</small>
      </button>
      <div className="agent-stack">
        <button type="button" className={agentFilter === "all" ? "agent-pill active" : "agent-pill"} onClick={() => setAgentFilter("all")}>
          <span>Všichni agenti</span>
          <small>{topics.length} témat</small>
        </button>
        {primaryAgents.map((agent) => {
          const material = materialByAgent.get(agent.slug);
          const agentTopics = topics.filter((t) => t.primaryAgent === agent.slug);
          return (
            <button
              key={agent.slug}
              type="button"
              className={agentFilter === agent.slug ? "agent-pill active" : "agent-pill"}
              onClick={() => setAgentFilter(agent.slug)}
            >
              <span>{agent.primaryCourses.join("/") || agent.name}</span>
              <small>
                {agentTopics.length} témat · {material?.files ?? 0} souborů
              </small>
            </button>
          );
        })}
      </div>
    </section>
  );
}
