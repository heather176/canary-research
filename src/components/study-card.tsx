import { Link } from "@tanstack/react-router";
import type { Study } from "@/data/studies";
import { ScoreBadge } from "@/components/score-badge";
import { BadgePill } from "@/components/badge-pill";

export function StudyCard({ study }: { study: Study }) {
  return (
    <Link
      to="/research/$id"
      params={{ id: study.id }}
      className="group flex flex-col gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-5 shadow-[0_1px_0_rgba(80,68,88,0.04)] transition hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_10px_30px_-18px_rgba(80,68,88,0.35)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted">
            <span>{study.field}</span>
            <span className="text-border-strong">·</span>
            <span>{study.year}</span>
          </div>
          <h3 className="font-display text-lg font-semibold leading-snug text-ink group-hover:text-ink">
            {study.title}
          </h3>
        </div>
        <ScoreBadge score={study.score} size="sm" />
      </div>
      <p className="text-[0.98rem] leading-relaxed text-muted line-clamp-3">{study.summary}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        {study.badges.map((b) => (
          <BadgePill key={b} label={b} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-border pt-3 text-sm text-muted">
        <span>{study.reviewCount} reviews</span>
        <span className="font-display font-medium text-ink opacity-80 group-hover:opacity-100">
          Open study →
        </span>
      </div>
    </Link>
  );
}
