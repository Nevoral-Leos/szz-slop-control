import { Users } from "lucide-react";
import "../styles/agent-board.css";
import type { AppState, TopicRow } from "../types";

function formatBytes(bytes: number) {
  if (!bytes) return "0 MB";
  return `${(bytes / 1024 / 1024).toFixed(bytes > 10 * 1024 * 1024 ? 0 : 1)} MB`;
}

interface AgentBoardProps {
  primaryAgents: AppState["topicsConfig"]["agents"];
  supportAgents: AppState["topicsConfig"]["agents"];
  topics: TopicRow[];
  materialByAgent: Map<string, AppState["materialStats"][number]>;
  onSelectAgent: (slug: string) => void;
}

export function AgentBoard({ primaryAgents, supportAgents, topics, materialByAgent, onSelectAgent }: AgentBoardProps) {
  const renderAgent = (agent: AppState["topicsConfig"]["agents"][number]) => {
    const material = materialByAgent.get(agent.slug);
    const ownedTopics = topics.filter((t) => t.primaryAgent === agent.slug);
    const average = ownedTopics.length ? ownedTopics.reduce((sum, t) => sum + t.progress.confidence, 0) / ownedTopics.length : 0;

    return (
      <button key={agent.slug} type="button" className="agent-card" onClick={() => onSelectAgent(agent.slug)}>
        <div className="agent-card-head">
          <Users aria-hidden="true" />
          <span>{agent.name}</span>
        </div>
        <p>{agent.role}</p>
        <div className="agent-card-stats">
          <span>{ownedTopics.length} témat</span>
          <span>{material?.files ?? 0} souborů</span>
          <span>{formatBytes(material?.bytes ?? 0)}</span>
          <span>{average.toFixed(1)} avg</span>
        </div>
      </button>
    );
  };

  return (
    <div className="agent-board">
      <section>
        <h2>Primární agenti</h2>
        <div className="agent-card-grid">{primaryAgents.map(renderAgent)}</div>
      </section>
      <section>
        <h2>Podpůrní agenti</h2>
        <div className="agent-card-grid">{supportAgents.map(renderAgent)}</div>
      </section>
    </div>
  );
}
