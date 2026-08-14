import type { Criterion, Study } from "@/data/studies";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

function barColor(c: Criterion) {
  if (c.score >= 8) return "bg-fresh";
  if (c.score >= 7) return "bg-canary-deep";
  if (c.score >= 5) return "bg-caution";
  return "bg-dim";
}

export function CriteriaPanel({ study }: { study: Study }) {
  const detractors = study.criteria.filter((c) => c.isDetracting || c.score <= 6);
  const strengths = study.criteria.filter((c) => !c.isDetracting && c.score > 6);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-medium text-ink">Scoring criteria</h2>
        <p className="mt-1 text-sm text-muted">
          Each dimension is 0–10. <strong className="text-ink">Detracting factors require a written rationale</strong>{" "}
          (model, controls, sample, measurement, etc.). No silent deductions.
        </p>
      </div>

      <div className="grid gap-3">
        {study.criteria.map((c) => (
          <div
            key={c.key}
            className={cn(
              "rounded-[var(--radius-lg)] border bg-surface p-4",
              c.isDetracting || c.score <= 6
                ? "border-caution/40 bg-caution-soft/30"
                : "border-border",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-display font-medium text-ink">
                {c.isDetracting || c.score <= 6 ? (
                  <AlertTriangle className="h-4 w-4 text-caution" aria-hidden />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-fresh" aria-hidden />
                )}
                {c.label}
              </div>
              <div className="font-display text-sm font-medium tabular-nums text-ink">
                {c.score}/10
                {(c.isDetracting || c.score <= 6) && (
                  <span className="ml-2 rounded-full bg-caution-soft px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide text-caution">
                    Detractor
                  </span>
                )}
              </div>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-border/70">
              <div
                className={cn("h-full rounded-full transition-all", barColor(c))}
                style={{ width: `${c.score * 10}%` }}
              />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              <span className="font-display font-medium text-ink">Rationale: </span>
              {c.rationale}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[var(--radius-lg)] border border-border bg-bg-warm p-4">
          <h3 className="font-display text-sm font-medium uppercase tracking-wide text-ink">
            Strengths ({strengths.length})
          </h3>
          <ul className="mt-2 space-y-1 text-sm text-muted">
            {strengths.map((c) => (
              <li key={c.key}>
                {c.label} · {c.score}/10
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-caution/30 bg-caution-soft/40 p-4">
          <h3 className="font-display text-sm font-medium uppercase tracking-wide text-caution">
            Detractors needing rationale ({detractors.length})
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-ink-soft">
            {detractors.map((c) => (
              <li key={c.key}>
                <span className="font-medium text-ink">
                  {c.label} ({c.score}/10):
                </span>{" "}
                {c.rationale}
              </li>
            ))}
            {detractors.length === 0 && <li>No major detractors flagged.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
