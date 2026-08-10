import { createFileRoute } from "@tanstack/react-router";
import { news } from "@/data/studies";

export const Route = createFileRoute("/news")({
  component: NewsPage,
});

function NewsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Current news</h1>
      <p className="mt-3 text-muted">
        Short updates on research library work, methods, and community calls for notes.
      </p>
      <div className="mt-8 space-y-4">
        {news.map((item) => (
          <article
            key={item.id}
            className="rounded-[var(--radius-lg)] border border-border bg-surface p-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
              <span className="rounded-full bg-canary px-2.5 py-0.5 text-ink">{item.tag}</span>
              <span>{item.date}</span>
            </div>
            <h2 className="mt-3 font-display text-xl font-semibold text-ink">{item.title}</h2>
            <p className="mt-2 leading-relaxed text-muted">{item.blurb}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
