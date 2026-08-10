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
    toast.success("Review saved on this practice site (local for now).");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Toaster position="top-center" richColors />
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Reviews</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Rate research like a careful tomato meter. If you dock points for model, controls, sample,
        or other criteria — <strong className="text-ink">write the rationale</strong>.
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-4 rounded-[var(--radius-xl)] border border-border bg-surface p-6"
      >
        <div>
          <label className="font-display text-sm font-semibold text-ink">Study</label>
          <select
            value={studyId}
            onChange={(e) => setStudyId(e.target.value)}
            className="mt-2 h-12 w-full rounded-[var(--radius)] border border-border bg-bg px-3 text-fg outline-none ring-canary focus:ring-2"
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
            <label className="font-display text-sm font-semibold text-ink">Your name</label>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="mt-2 h-12 w-full rounded-[var(--radius)] border border-border bg-bg px-3 outline-none ring-canary focus:ring-2"
              placeholder="Name or initials"
            />
          </div>
          <div>
            <label className="font-display text-sm font-semibold text-ink">
              Overall score: {score}/100
            </label>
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
          <label className="font-display text-sm font-semibold text-ink">Review</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            className="mt-2 w-full rounded-[var(--radius)] border border-border bg-bg px-3 py-3 outline-none ring-canary focus:ring-2"
            placeholder="What was careful? What needs replication?"
          />
        </div>
        <div className="rounded-[var(--radius-lg)] border border-caution/30 bg-caution-soft/30 p-4">
          <div className="font-display text-sm font-bold text-ink">Optional detractor + rationale</div>
          <p className="mt-1 text-xs text-muted">
            Flag model, controls, sample, measurement, etc. Rationale is required if you select one.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <select
              value={detractorKey}
              onChange={(e) => setDetractorKey(e.target.value as CriterionKey | "")}
              className="h-11 rounded-[var(--radius)] border border-border bg-surface px-3 text-sm outline-none ring-canary focus:ring-2"
            >
              <option value="">No specific detractor</option>
              {CRITERION_KEYS.map((k) => (
                <option key={k} value={k}>
                  {CRITERION_LABELS[k]}
                </option>
              ))}
            </select>
            <input
              value={detractorWhy}
              onChange={(e) => setDetractorWhy(e.target.value)}
              disabled={!detractorKey}
              placeholder="Why does this hurt the score?"
              className="h-11 rounded-[var(--radius)] border border-border bg-surface px-3 text-sm outline-none ring-canary focus:ring-2 disabled:opacity-50"
            />
          </div>
        </div>
        <button
          type="submit"
          className="inline-flex h-12 items-center rounded-full bg-ink px-6 font-display text-sm font-semibold text-canary hover:bg-ink-soft"
        >
          Submit review
        </button>
        <p className="text-xs text-muted">Reviewing: {studyTitle}</p>
      </form>

      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-ink">Recent reviews</h2>
        <div className="mt-4 space-y-3">
          {local.map((r) => {
            const study = studies.find((s) => s.id === r.studyId);
            return (
              <article
                key={r.id}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-display font-semibold text-ink">{r.author}</div>
                    <div className="text-sm text-muted">{study?.title ?? r.studyId}</div>
                  </div>
                  <div className="font-display text-sm font-bold text-ink">{r.score}/100</div>
                </div>
                <p className="mt-3 text-muted">{r.body}</p>
                {r.detractors?.map((d, i) => (
                  <p key={i} className="mt-2 rounded-[var(--radius)] bg-caution-soft/50 px-3 py-2 text-sm text-ink-soft">
                    <span className="font-display font-semibold text-caution">{d.criterion}:</span>{" "}
                    {d.rationale}
                  </p>
                ))}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
