import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { experienceNotes, topics } from "@/data/community";
import { toast, Toaster } from "sonner";

export const Route = createFileRoute("/log")({
  component: LogPage,
});

type LocalNote = {
  id: string;
  topicId: string;
  observation: string;
  context: string;
  intensity: number;
  date: string;
};

const STORAGE_KEY = "canary-experience-log-v1";

function LogPage() {
  const [topicId, setTopicId] = useState(topics[0]?.id ?? "");
  const [observation, setObservation] = useState("");
  const [context, setContext] = useState("");
  const [intensity, setIntensity] = useState(5);
  const [mine, setMine] = useState<LocalNote[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setMine(JSON.parse(raw) as LocalNote[]);
    } catch {
      /* ignore */
    }
  }, []);

  function persist(next: LocalNote[]) {
    setMine(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (observation.trim().length < 12) {
      toast.error("Add a short observation (what you noticed).");
      return;
    }
    const note: LocalNote = {
      id: `ln-${Date.now()}`,
      topicId,
      observation: observation.trim(),
      context: context.trim() || "No extra context",
      intensity,
      date: new Date().toISOString().slice(0, 10),
    };
    persist([note, ...mine]);
    setObservation("");
    setContext("");
    toast.success("Saved to your local observation log.");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Toaster position="top-center" richColors />
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">My observation log</h1>
      <p className="mt-3 text-muted">
        Track conditions, symptoms, environments, and interventions as{" "}
        <strong className="text-ink">self-reported observations</strong> — PatientsLikeMe-style
        tracking adapted for citizen science. Stored in this browser for the practice site. Not
        medical monitoring.
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-4 rounded-[var(--radius-xl)] border border-border bg-surface p-6"
      >
        <div>
          <label className="font-display text-sm font-semibold text-ink">Topic</label>
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="mt-2 h-12 w-full rounded-[var(--radius)] border border-border bg-bg px-3 outline-none ring-canary focus:ring-2"
          >
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-display text-sm font-semibold text-ink">What did you observe?</label>
          <textarea
            value={observation}
            onChange={(e) => setObservation(e.target.value)}
            rows={3}
            className="mt-2 w-full rounded-[var(--radius)] border border-border bg-bg px-3 py-3 outline-none ring-canary focus:ring-2"
            placeholder="Describe the observation without diagnosing…"
          />
        </div>
        <div>
          <label className="font-display text-sm font-semibold text-ink">
            Context / confounds
          </label>
          <input
            value={context}
            onChange={(e) => setContext(e.target.value)}
            className="mt-2 h-12 w-full rounded-[var(--radius)] border border-border bg-bg px-3 outline-none ring-canary focus:ring-2"
            placeholder="Sleep, weather, exertion, new products, filtration…"
          />
        </div>
        <div>
          <label className="font-display text-sm font-semibold text-ink">
            Intensity (self-rated): {intensity}/10
          </label>
          <input
            type="range"
            min={0}
            max={10}
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            className="mt-3 w-full accent-[var(--color-canary-deep)]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-12 items-center rounded-full bg-ink px-6 font-display text-sm font-semibold text-canary"
        >
          Save note
        </button>
      </form>

      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-ink">Your notes</h2>
        <div className="mt-4 space-y-3">
          {mine.length === 0 && (
            <p className="text-muted">No personal notes yet — add your first above.</p>
          )}
          {mine.map((n) => {
            const topic = topics.find((t) => t.id === n.topicId);
            return (
              <article
                key={n.id}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
              >
                <div className="flex flex-wrap justify-between gap-2 text-sm">
                  <span className="font-display font-semibold text-ink">{topic?.name}</span>
                  <span className="text-muted">
                    {n.date} · intensity {n.intensity}/10
                  </span>
                </div>
                <p className="mt-2 text-muted">{n.observation}</p>
                <p className="mt-1 text-sm text-ink-faint">Context: {n.context}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-xl font-bold text-ink">Community examples</h2>
        <div className="mt-4 space-y-3">
          {experienceNotes.slice(0, 3).map((n) => (
            <article
              key={n.id}
              className="rounded-[var(--radius-lg)] border border-dashed border-border bg-bg-warm p-5"
            >
              <div className="text-sm font-display font-semibold text-ink">{n.author}</div>
              <p className="mt-2 text-sm text-muted">{n.observation}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
