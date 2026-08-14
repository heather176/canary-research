import { Link } from "@tanstack/react-router";
import type { Study } from "@/data/studies";
import { ScoreBadge } from "@/components/score-badge";
import { BadgePill } from "@/components/badge-pill";
import { MediaThumb, defaultStudyClaim, studyThumbMeta } from "@/components/media-thumb";

export function StudyCard({ study }: { study: Study }) {
  const { icon, tone } = studyThumbMeta(study.field);
  const claim = study.claim ?? defaultStudyClaim(study.field, study.score);

  return (
    <Link
      to="/research/$id"
      params={{ id: study.id }}
      className="group flex flex-col gap-0 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-[0_1px_0_rgba(80,68,88,0.04)] transition hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_10px_30px_-18px_rgba(80,68,88,0.35)] sm:flex-row"
    >
      <div className="border-b border-border p-3 sm:w-[7.25rem] sm:shrink-0 sm:border-b-0 sm:border-r">
        <MediaThumb
          icon={icon}
          label={study.field.split(" ")[0]}
          claim={claim}
          tone={tone}
          size="md"
          className="h-full min-h-[5.5rem] w-full sm:min-h-[7.5rem]"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-muted">
              <span className="uppercase">{study.field}</span>
              <span className="text-border-strong">·</span>
              <span>{study.year}</span>
            </div>
            <h3 className="font-display text-base font-medium leading-snug text-ink sm:text-[1.05rem]">
              {study.title}
            </h3>
          </div>
          <ScoreBadge score={study.score} size="sm" />
        </div>
        <p className="text-[0.95rem] font-normal leading-relaxed text-muted line-clamp-2">
          {study.summary}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {study.badges.map((b) => (
            <BadgePill key={b} label={b} />
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3 text-sm text-muted">
          <span>{study.reviewCount} reviews</span>
          <span className="font-display text-sm font-medium text-ink-soft group-hover:text-ink">
            Open study →
          </span>
        </div>
      </div>
    </Link>
  );
}
