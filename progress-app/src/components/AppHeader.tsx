import { FileText, RefreshCcw } from "lucide-react";

type CountdownValue = {
  days: number;
  hours: number;
  minutes: number;
  over: boolean;
};

interface AppHeaderProps {
  specialization: string;
  progressPath: string;
  countdown: CountdownValue;
  onRefresh: () => void | Promise<void>;
}

export function AppHeader({ specialization, progressPath, countdown, onRefresh }: AppHeaderProps) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">{specialization}</p>
        <h1>SZZ Progress</h1>
      </div>
      <div className="topbar-actions">
        <span className="data-path">
          <FileText aria-hidden="true" /> {progressPath}
        </span>
        <span className="topbar-countdown" title="Do SZZ (20.6.2026)">
          {countdown.over ? "SZZ!" : `${countdown.days}d ${countdown.hours}h ${countdown.minutes}m`}
        </span>
        <button type="button" className="icon-button" onClick={() => void onRefresh()} title="Obnovit data">
          <RefreshCcw aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
