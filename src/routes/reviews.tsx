import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CRITERION_LABELS, type CriterionKey, seedReviews, studies } from "@/data/studies";
import { toast, Toaster } from "sonner";

export const Route = createFileRoute("/reviews")({
  component: ReviewsPage,
});

const CRITERION_KEYS = Object.keys(CRITERION_LABELS) as CriterionKey[];

function ReviewsPage() {
  const [studyId, setStudyId] = useState(studies[0]?.id ?? "");
  const [author, setAuthor] = useState("");
  const [score, setScore] = useState(80);
  const [body, setBody] = useState("");
  const [detractorKey, setDetractorKey] = useState<CriterionKey | "">("");
  const [detractorWhy, setDetractorWhy] = useState("");
  const [local, setLocal] = useState(seedReviews);

  const studyTitle = useMemo(
    () => studies.find((s) => s.id === studyId)?.title ?? "Study",
    [studyId],
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!author.trim() || body.trim().length < 20) {
      toast.error("Add your name and a short review (20+ characters).");
      return;
    }
    if (detractorKey && detractorWhy.trim().length < 12) {
      toast.error("If you flag a detractor, explain why (rationale required).");
      return;
    }
    const detractors =
      detractorKey && detractorWhy.trim()
        ? [{ criterion: CRITERION_LABELS[detractorKey], rationale: detractorWhy.trim() }]
        : undefined;
    const next = {
      id: `local-${Date.now()}`,
      studyId,
      author: author.trim(),
      score,
      body: body.trim(),
      date: new Date().toISOString().slice(0, 10),
      detractors,
    };
    setLocal((prev) => [next, ...prev]);
    setBody("");
    setDetractorKey("");
    setDetractorWhy("");

    toast.success("Review saved.");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Toaster position="top-center" richColors />
      <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        Reviews
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Score research and require written rationales for detractors. Canary Points are only for
        accounts and observation notes — not reviews.
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-4 rounded-[var(--radius-xl)] border border-border bg-surface p-6"
      >
        <div>
          <label className="font-display text-sm font-medium text-ink">Study</label>
          <select
            value={studyId}
            onChange={(e) => setStudyId(e.target.value)}
            className="mt-2 h-11 w-full rounded-[var(--radius)] border border-border bg-bg px-3"
          >
            {studies.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="font-display text-sm font-medium text-ink">Your name</label>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="mt-2 h-11 w-full rounded-[var(--radius)] border border-border bg-bg px-3"
            />
          </div>
          <div>
            <label className="font-display text-sm font-medium text-ink">Score: {score}</label>
            <input
              type="range"
              min={0}
              max={100}
              value={score}
              onChange={(e) => setScore(Number(e.target.value))}
              className="mt-4 w-full accent-[var(--color-canary-deep)]"
            />
          </div>
        </div>
        <div>
          <label className="font-display text-sm font-medium text-ink">Review</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            className="mt-2 w-full rounded-[var(--radius)] border border-border bg-bg px-3 py-3"
            placeholder="What holds up? What needs a written rationale?"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="font-display text-sm font-medium text-ink">
              Optional detractor criterion
            </label>
            <select
              value={detractorKey}
              onChange={(e) => setDetractorKey(e.target.value as CriterionKey | "")}
              className="mt-2 h-11 w-full rounded-[var(--radius)] border border-border bg-bg px-3"
            >
              <option value="">None</option>
              {CRITERION_KEYS.map((k) => (
                <option key={k} value={k}>
                  {CRITERION_LABELS[k]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-display text-sm font-medium text-ink">Detractor rationale</label>
            <input
              value={detractorWhy}
              onChange={(e) => setDetractorWhy(e.target.value)}
              className="mt-2 h-11 w-full rounded-[var(--radius)] border border-border bg-bg px-3"
              placeholder="Required if you flag a detractor"
            />
          </div>
        </div>
        <p className="text-xs text-muted">Reviewing: {studyTitle}</p>

        <button
          type="submit"
          className="inline-flex h-11 items-center rounded-full bg-ink px-6 font-display text-sm font-medium text-canary"
        >
          Submit review
        </button>
      </form>

      <section className="mt-10 space-y-3">
        <h2 className="font-display text-xl font-medium text-ink">Recent reviews</h2>
        {local.map((r) => {
          const study = studies.find((s) => s.id === r.studyId);
          return (
            <article
              key={r.id}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
            >
              <div className="flex flex-wrap justify-between gap-2 text-sm">
                <span className="font-display font-medium text-ink">{r.author}</span>
                <span className="text-muted">
                  {r.date} · score {r.score}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">{study?.title}</p>
              <p className="mt-2 text-sm text-muted">{r.body}</p>
              {r.detractors?.map((d, i) => (
                <p key={i} className="mt-2 text-xs text-caution">
                  <span className="font-medium">{d.criterion}:</span> {d.rationale}
                </p>
              ))}
            </article>
          );
        })}
      </section>
    </div>
  );
}
