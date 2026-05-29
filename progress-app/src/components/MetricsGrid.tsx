import { BookOpen, Check, ListFilter, MessageSquareText, TimerReset } from "lucide-react";

interface MetricsGridProps {
  studiedCount: number;
  totalCount: number;
  highConfidenceCount: number;
  reviewCount: number;
  averageConfidence: number;
  lowConfidenceCount: number;
}

export function MetricsGrid({ studiedCount, totalCount, highConfidenceCount, reviewCount, averageConfidence, lowConfidenceCount }: MetricsGridProps) {
  return (
    <section className="metrics-grid" aria-label="Souhrn progresu">
      <article className="metric">
        <BookOpen aria-hidden="true" />
        <span>
          {studiedCount}/{totalCount}
        </span>
        <p>rozpracováno</p>
      </article>
      <article className="metric">
        <Check aria-hidden="true" />
        <span>{highConfidenceCount}</span>
        <p>confidence 4+</p>
      </article>
      <article className="metric">
        <TimerReset aria-hidden="true" />
        <span>{reviewCount}</span>
        <p>k zopakování</p>
      </article>
      <article className="metric">
        <ListFilter aria-hidden="true" />
        <span>{averageConfidence.toFixed(1)}</span>
        <p>confidence avg</p>
      </article>
      <article className="metric warning">
        <MessageSquareText aria-hidden="true" />
        <span>{lowConfidenceCount}</span>
        <p>confidence 0-1</p>
      </article>
    </section>
  );
}
