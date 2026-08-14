import { createFileRoute } from "@tanstack/react-router";
import { news } from "@/data/studies";
import { NewsCard } from "@/components/news-card";

export const Route = createFileRoute("/news")({
  component: NewsPage,
});

function NewsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        Current news
      </h1>
      <p className="mt-3 text-muted">
        Short updates on research library work, methods, and community calls for notes.
      </p>
      <div className="mt-8 space-y-3">
        {news.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
