import { createFileRoute, Link } from "@tanstack/react-router";
import { topics } from "@/data/community";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/topics/")({
  component: TopicsPage,
});

function TopicsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-medium text-ink sm:text-4xl">Topic communities</h1>
      <p className="mt-3 max-w-2xl text-muted">
        PatientsLikeMe-style condition hubs — adapted for <strong className="text-ink">citizen science</strong>:
        shared notes, questions, and research maps. Observational language only; not a clinic.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t) => (
          <Link
            key={t.id}
            to="/topics/$id"
            params={{ id: t.id }}
            className="group rounded-[var(--radius-lg)] border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_12px_30px_-20px_rgba(80,68,88,0.4)]"
          >
            <div
              className={cn(
                "mb-3 inline-flex rounded-full px-2.5 py-1 font-display text-[0.65rem] font-medium uppercase tracking-wide",
                t.color === "canary" && "bg-canary-soft text-ink",
                t.color === "fresh" && "bg-fresh-soft text-fresh",
                t.color === "ink" && "bg-surface-muted text-ink",
              )}
            >
              Community
            </div>
            <h2 className="font-display text-lg font-medium text-ink group-hover:underline">
              {t.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.blurb}</p>
            <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-3 text-xs font-medium text-muted">
              <span>{t.members} members</span>
              <span>{t.openQuestions} questions</span>
              <span>{t.notesLogged} notes</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
