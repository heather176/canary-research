import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getStudy, seedReviews } from "@/data/studies";
import { getTopic } from "@/data/community";
import { ScoreBadge } from "@/components/score-badge";
import { BadgePill } from "@/components/badge-pill";
import { CriteriaPanel } from "@/components/criteria-panel";

export const Route = createFileRoute("/research/$id")({
  component: StudyDetailPage,
});

function StudyDetailPage() {
  const { id } = Route.useParams();
  const study = getStudy(id);
  if (!study) throw notFound();

  const reviews = seedReviews.filter((r) => r.studyId === study.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link to="/research" className="font-display text-sm font-semibold text-muted hover:text-ink">
        ← Research library
      </Link>

      <div className="mt-6 grid gap-8 rounded-[var(--radius-xl)] border border-border bg-surface p-6 sm:p-8 md:grid-cols-[1fr_auto]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
            <span>{study.field}</span>
            <span>·</span>
            <span>{study.year}</span>
            <span>·</span>
            <span>{study.source}</span>
          </div>
          <h1 className="mt-3 text-balance font-display text-3xl font-bold text-ink">{study.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{study.summary}</p>
          {study.methodsNote && (
            <p className="mt-3 rounded-[var(--radius)] bg-bg-warm px-3 py-2 text-sm text-ink-soft">
              <span className="font-display font-semibold text-ink">Methods: </span>
              {study.methodsNote}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            {study.badges.map((b) => (
              <BadgePill key={b} label={b} />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {study.topicIds.map((tid) => {
              const t = getTopic(tid);
              return (
                <Link
                  key={tid}
                  to="/topics/$id"
                  params={{ id: tid }}
                  className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-ink-soft hover:bg-canary-soft hover:text-ink"
                >
                  {t?.name ?? tid}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col items-center justify-start gap-2 rounded-[var(--radius-lg)] bg-bg-warm p-5">
          <ScoreBadge score={study.score} size="lg" />
          <div className="text-center text-sm text-muted">{study.reviewCount} reviews</div>
        </div>
      </div>

      <section className="mt-10">
        <CriteriaPanel study={study} />
      </section>

      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-ink">Community reviews</h2>
          <Link to="/reviews" className="font-display text-sm font-semibold text-ink">
            Write a review →
          </Link>
        </div>
        <div className="space-y-3">
          {reviews.length === 0 && (
            <div className="rounded-[var(--radius-lg)] border border-dashed border-border bg-surface p-6 text-muted">
              No reviews yet for this study.
            </div>
          )}
          {reviews.map((r) => (
            <article
              key={r.id}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-display font-semibold text-ink">{r.author}</div>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <span className="font-display font-bold text-ink">{r.score}/100</span>
                  <span>{r.date}</span>
                </div>
              </div>
              <p className="mt-3 leading-relaxed text-muted">{r.body}</p>
              {r.detractors && r.detractors.length > 0 && (
                <div className="mt-3 rounded-[var(--radius)] border border-caution/25 bg-caution-soft/40 p-3">
                  <div className="font-display text-xs font-bold uppercase tracking-wide text-caution">
                    Reviewer-flagged detractors
                  </div>
                  <ul className="mt-2 space-y-2 text-sm text-ink-soft">
                    {r.detractors.map((d, i) => (
                      <li key={i}>
                        <span className="font-semibold text-ink">{d.criterion}:</span> {d.rationale}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <div className="mt-8 rounded-[var(--radius-lg)] border border-canary-deep/30 bg-canary-soft/50 p-5 text-sm text-ink-soft">
        <strong className="font-display text-ink">Disclaimer:</strong> Canary Research is a
        citizen-science knowledge layer — observational and non-clinical. Scores, reviews, and
        experience notes are research tools, not diagnoses or medical advice.
      </div>
    </div>
  );
}
