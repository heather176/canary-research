import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  MessageSquareQuote,
  Store,
  ClipboardList,
} from "lucide-react";
import { news, studies } from "@/data/studies";
import { topics, contributions } from "@/data/community";
import { getPeptide } from "@/data/peptides";
import { CategoryBadge } from "@/components/peptide-meta";
import { StudyCard } from "@/components/study-card";
import { ScoreBadge } from "@/components/score-badge";
import { NewsCard } from "@/components/news-card";
import { MediaThumb, studyThumbMeta } from "@/components/media-thumb";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const featured = [...studies].sort((a, b) => b.score - a.score).slice(0, 3);
  const top = featured[0];
  const openCalls = contributions.filter((c) => c.status === "open").length;
  const topThumb = top ? studyThumbMeta(top.field) : null;
  const peptideTopics = topics.filter((t) => t.kind === "peptide");

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-[linear-gradient(180deg,var(--color-bg-warm)_0%,var(--color-bg)_70%)]">
        <div className="pointer-events-none absolute -right-16 top-8 h-64 w-64 rounded-full bg-canary/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/90 px-3 py-1.5 text-xs font-medium tracking-wide text-ink shadow-sm">
              <img
                src="/brand/logo-mark-clean.png"
                alt=""
                className="h-5 w-5 rounded-md object-cover"
              />
              <span className="uppercase tracking-[0.05em]">Knowledge marketplace</span>
              <span className="text-border-strong">·</span>
              <span className="text-muted">Citizen science</span>
            </div>
            <h1 className="max-w-xl text-balance font-display text-[2rem] font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Research you can score — and critique with reasons.
            </h1>
            <p className="max-w-xl text-[0.98rem] leading-relaxed text-muted sm:text-[1.05rem]">
              Canary Research is a careful library and community for observational science:
              tomato-meter scores, <span className="font-medium text-ink">detractor rationales</span>{" "}
              (model, controls, sample…), lived notes, and open contribution calls. Inspired by peer
              health networks — without clinical claims.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/research"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-canary transition hover:bg-ink-soft"
              >
                Browse research
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                to="/marketplace"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-medium text-ink shadow-sm hover:bg-surface-muted"
              >
                Open marketplace
              </Link>
            </div>
            <div className="flex flex-wrap gap-5 pt-1 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <FlaskConical className="h-4 w-4" strokeWidth={1.6} /> Criteria + rationales
              </span>
              <span className="inline-flex items-center gap-2">
                <ClipboardList className="h-4 w-4" strokeWidth={1.6} /> Observation logs
              </span>
              <span className="inline-flex items-center gap-2">
                <Store className="h-4 w-4" strokeWidth={1.6} /> {openCalls} open calls
              </span>
            </div>
          </div>

          {top && topThumb && (
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-[0_20px_50px_-30px_rgba(80,68,88,0.4)]">
              <div className="grid gap-0 sm:grid-cols-[7.5rem_1fr]">
                <div className="border-b border-border p-3 sm:border-b-0 sm:border-r">
                  <MediaThumb
                    icon={topThumb.icon}
                    label="Featured"
                    claim={top.claim ?? `Score ${top.score}`}
                    tone={topThumb.tone}
                    className="h-full min-h-[6.5rem] w-full"
                  />
                </div>
                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium uppercase tracking-[0.05em] text-muted">
                      Featured score
                    </span>
                    <ScoreBadge score={top.score} size="sm" />
                  </div>
                  <h2 className="font-display text-lg font-medium leading-snug text-ink">
                    {top.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">
                    {top.summary}
                  </p>
                  <Link
                    to="/research/$id"
                    params={{ id: top.id }}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:underline"
                  >
                    Open study <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {peptideTopics.length > 0 && (
        <section className="border-b border-border bg-bg-warm/40">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="mb-2 flex flex-wrap items-end justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-caution-soft text-caution ring-1 ring-caution/20">
                  <FlaskConical className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.65} />
                </span>
                <h2 className="font-display text-2xl font-medium tracking-tight text-ink">
                  Peptides (observational library)
                </h2>
              </div>
              <Link
                to="/topics"
                className="hidden items-center gap-1 text-sm font-medium text-ink underline-offset-4 hover:underline sm:inline-flex"
              >
                All topics <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
            <p className="max-w-3xl text-sm leading-relaxed text-muted">
              Literature and community hubs for peptides commonly circulating in the unregulated
              grey-market space. Tracked to <span className="font-medium text-ink">score the
              evidence and require detractor rationales</span> — not an endorsement, catalog, or
              how-to. Unknown identity, purity, and contamination of grey-market material are scored
              as measurement and generalizability limits. Observational only; no dosing or sourcing.
            </p>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {peptideTopics.map((t) => {
                const peptide = getPeptide(t.id);
                return (
                  <Link
                    key={t.id}
                    to="/topics/$id"
                    params={{ id: t.id }}
                    className="group flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-border bg-surface px-4 py-3 transition hover:border-border-strong hover:shadow-sm"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-display text-[0.95rem] font-medium text-ink">
                        {t.name}
                      </span>
                      {peptide ? (
                        <CategoryBadge category={peptide.category} size="sm" className="mt-1" />
                      ) : (
                        <span className="block text-xs text-muted">
                          {t.notesLogged} notes logged
                        </span>
                      )}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-ink"
                      strokeWidth={1.75}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">
              Top-scored research
            </h2>
            <p className="mt-1 text-sm text-muted">Criteria-scored library entries with rationales.</p>
          </div>
          <Link
            to="/research"
            className="hidden items-center gap-1 text-sm font-medium text-ink underline-offset-4 hover:underline sm:inline-flex"
          >
            All research <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
        <div className="grid gap-4">
          {featured.map((s) => (
            <StudyCard key={s.id} study={s} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-bg-warm/50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink">Topics</h2>
              <p className="mt-1 text-sm text-muted">Communities for shared observational notes.</p>
            </div>
            <Link
              to="/topics"
              className="hidden items-center gap-1 text-sm font-medium text-ink underline-offset-4 hover:underline sm:inline-flex"
            >
              All topics <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topics.slice(0, 6).map((t) => (
              <Link
                key={t.id}
                to="/topics/$id"
                params={{ id: t.id }}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 transition hover:border-border-strong hover:shadow-sm"
              >
                <div className="font-display text-base font-medium text-ink">{t.name}</div>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted">{t.blurb}</p>
                <div className="mt-3 text-xs text-muted">
                  {t.members} members · {t.notesLogged} notes
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">
              News & signals
            </h2>
            <p className="mt-1 text-sm text-muted">Careful coverage with score context.</p>
          </div>
          <Link
            to="/news"
            className="hidden items-center gap-1 text-sm font-medium text-ink underline-offset-4 hover:underline sm:inline-flex"
          >
            All news <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {news.slice(0, 4).map((n) => (
            <NewsCard key={n.id} item={n} />
          ))}
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Link
            to="/reviews"
            className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 transition hover:border-border-strong"
          >
            <MessageSquareQuote className="h-5 w-5 text-ink" strokeWidth={1.6} />
            <div className="mt-3 font-display text-base font-medium text-ink">Reviews</div>
            <p className="mt-1 text-sm text-muted">Score studies with required detractor notes.</p>
          </Link>
          <Link
            to="/log"
            className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 transition hover:border-border-strong"
          >
            <ClipboardList className="h-5 w-5 text-ink" strokeWidth={1.6} />
            <div className="mt-3 font-display text-base font-medium text-ink">Observation log</div>
            <p className="mt-1 text-sm text-muted">Share notes · earn Canary Points.</p>
          </Link>
          <Link
            to="/community"
            className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 transition hover:border-border-strong"
          >
            <BookOpen className="h-5 w-5 text-ink" strokeWidth={1.6} />
            <div className="mt-3 font-display text-base font-medium text-ink">Community</div>
            <p className="mt-1 text-sm text-muted">Threads, members, and open questions.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
