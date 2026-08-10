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
import { StudyCard } from "@/components/study-card";
import { ScoreBadge } from "@/components/score-badge";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const featured = [...studies].sort((a, b) => b.score - a.score).slice(0, 3);
  const top = featured[0];
  const openCalls = contributions.filter((c) => c.status === "open").length;

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-[linear-gradient(180deg,var(--color-bg-warm)_0%,var(--color-bg)_70%)]">
        <div className="pointer-events-none absolute -right-16 top-8 h-64 w-64 rounded-full bg-canary/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-wide text-ink">
              <span className="h-2 w-2 rounded-full bg-canary-deep" />
              Knowledge marketplace · Citizen science
            </div>
            <h1 className="max-w-xl text-balance font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Research you can score — and critique with reasons.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Canary Research is a careful library and community for observational science:
              tomato-meter scores, <strong className="text-ink">detractor rationales</strong>{" "}
              (model, controls, sample…), lived notes, and open contribution calls. Inspired by
              peer health networks — without clinical claims.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/research"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-5 font-display text-sm font-semibold text-canary transition hover:bg-ink-soft"
              >
                Browse research
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/marketplace"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-surface px-5 font-display text-sm font-semibold text-ink hover:bg-surface-muted"
              >
                Open marketplace
              </Link>
            </div>
            <div className="flex flex-wrap gap-5 pt-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <FlaskConical className="h-4 w-4" /> Criteria + rationales
              </span>
              <span className="inline-flex items-center gap-2">
                <ClipboardList className="h-4 w-4" /> Observation logs
              </span>
              <span className="inline-flex items-center gap-2">
                <Store className="h-4 w-4" /> {openCalls} open calls
              </span>
            </div>
          </div>

          {top && (
            <div className="rounded-[var(--radius-xl)] border border-border bg-surface p-6 shadow-[0_20px_50px_-30px_rgba(80,68,88,0.45)]">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="font-display text-xs font-semibold uppercase tracking-wide text-muted">
                  Featured score
                </span>
                <ScoreBadge score={top.score} size="lg" />
              </div>
              <h2 className="font-display text-xl font-semibold text-ink">{top.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{top.summary}</p>
              <p className="mt-3 text-xs font-medium text-caution">
                {top.criteria.filter((c) => c.isDetracting || c.score <= 6).length} detractors with
                written rationales
              </p>
              <Link
                to="/research/$id"
                params={{ id: top.id }}
                className="mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold text-ink"
              >
                See criteria breakdown
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">What you can do here</h2>
            <p className="mt-1 text-muted">PatientsLikeMe-inspired capabilities, research-framed</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              to: "/topics" as const,
              icon: MessageSquareQuote,
              title: "Topic communities",
              body: "Join PFAS, post-viral, air/water, methods hubs with Q&A and notes.",
            },
            {
              to: "/log" as const,
              icon: ClipboardList,
              title: "Track observations",
              body: "Log symptoms, environments, and confounds as self-reports — not diagnoses.",
            },
            {
              to: "/research" as const,
              icon: BookOpen,
              title: "Score research",
              body: "0–100 meters with model, controls, sample, and other criteria + rationales.",
            },
            {
              to: "/marketplace" as const,
              icon: Store,
              title: "Contribute",
              body: "Pick open calls for data, reviews, replications, and protocols.",
            },
          ].map((card) => (
            <Link
              key={card.title}
              to={card.to}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 hover:border-border-strong"
            >
              <card.icon className="h-5 w-5 text-ink-soft" />
              <h3 className="mt-3 font-display font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm text-muted">{card.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-bg-warm">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">Topic communities</h2>
              <p className="mt-1 text-muted">{topics.length} active research topics</p>
            </div>
            <Link to="/topics" className="font-display text-sm font-semibold text-ink">
              All topics →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {topics.slice(0, 4).map((t) => (
              <Link
                key={t.id}
                to="/topics/$id"
                params={{ id: t.id }}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 hover:border-border-strong"
              >
                <div className="font-display font-semibold text-ink">{t.name}</div>
                <div className="mt-2 text-xs text-muted">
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
            <h2 className="font-display text-2xl font-bold text-ink">Top-scored research</h2>
            <p className="mt-1 text-muted">With transparent detractor rationales</p>
          </div>
          <Link to="/research" className="font-display text-sm font-semibold text-ink">
            Full library →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((s) => (
            <StudyCard key={s.id} study={s} />
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-bg-warm">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">News</h2>
            </div>
            <Link to="/news" className="font-display text-sm font-semibold text-ink">
              All news →
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {news.slice(0, 4).map((item) => (
              <article
                key={item.id}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                  <span className="rounded-full bg-canary-soft px-2 py-0.5 text-ink">{item.tag}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.blurb}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
