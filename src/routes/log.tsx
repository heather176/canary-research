import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { communityTopics, experienceNotes, topics } from "@/data/community";
import { toast, Toaster } from "sonner";
import { earnPoints, loadPointsState } from "@/lib/grael-points-store";
import type { PointsState } from "@/data/grael-points";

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
  const loggableTopics = communityTopics();
  const [topicId, setTopicId] = useState(loggableTopics[0]?.id ?? "");
  const [observation, setObservation] = useState("");
  const [context, setContext] = useState("");
  const [intensity, setIntensity] = useState(5);
  const [mine, setMine] = useState<LocalNote[]>([]);
  const [points, setPoints] = useState<PointsState | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setMine(JSON.parse(raw) as LocalNote[]);
    } catch {
      /* ignore */
    }
    setPoints(loadPointsState());
  }, []);

  const logLinked = points?.completedOnce.includes("link_observation_log") ?? false;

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

    let msg = "Saved to your local observation log.";
    if (points?.accountEmail && logLinked) {
      const r = earnPoints(points, "log_observation", "Observation note shared");
      setPoints(r.state);
      if (r.ok) msg = `${msg} ${r.message}`;
    }
    toast.success(msg);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Toaster position="top-center" richColors />
      <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        My observation log
      </h1>
      <p className="mt-3 text-muted">
        Track conditions, symptoms, environments, and interventions as{" "}
        <span className="font-medium text-ink">self-reported observations</span> — PatientsLikeMe-style
        tracking adapted for citizen science. Stored in this browser. Not medical monitoring.
      </p>

      <div className="mt-5 rounded-[var(--radius-lg)] border border-border bg-canary-soft/50 p-4">
        <div className="font-display text-sm font-medium text-ink">Canary Points</div>
        <p className="mt-1 text-sm text-muted">
          Share observation notes to earn Canary Points (after an account on{" "}
          <Link to="/points" className="font-medium text-ink underline-offset-2 hover:underline">
            Points
          </Link>
          ). Redeem for a discount on Grael products. Voluntary · observational only.
        </p>
        {points?.accountEmail && !logLinked ? (
          <button
            type="button"
            className="mt-3 inline-flex h-10 items-center rounded-full bg-ink px-4 font-display text-xs font-medium text-canary"
            onClick={() => {
              const r = earnPoints(points, "link_observation_log");
              setPoints(r.state);
              if (r.ok) toast.success(`${r.message} — notes now earn +15 pts each`);
              else toast.error(r.message);
            }}
          >
            Opt in log → +75 pts
          </button>
        ) : logLinked ? (
          <p className="mt-2 text-xs font-medium text-fresh">Log linked · +15 pts per note shared</p>
        ) : (
          <Link
            to="/points"
            className="mt-3 inline-flex h-10 items-center rounded-full border border-border bg-surface px-4 font-display text-xs font-medium text-ink"
          >
            Create account on Points first
          </Link>
        )}
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-4 rounded-[var(--radius-xl)] border border-border bg-surface p-6"
      >
        <div>
          <label className="font-display text-sm font-medium text-ink">Topic</label>
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="mt-2 h-11 w-full rounded-[var(--radius)] border border-border bg-bg px-3"
          >
            {loggableTopics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-display text-sm font-medium text-ink">What did you notice?</label>
          <textarea
            value={observation}
            onChange={(e) => setObservation(e.target.value)}
            rows={4}
            className="mt-2 w-full rounded-[var(--radius)] border border-border bg-bg px-3 py-2 text-sm"
            placeholder="Observation only — not a diagnosis or treatment claim."
          />
        </div>
        <div>
          <label className="font-display text-sm font-medium text-ink">
            Context / confounds (optional)
          </label>
          <textarea
            value={context}
            onChange={(e) => setContext(e.target.value)}
            rows={2}
            className="mt-2 w-full rounded-[var(--radius)] border border-border bg-bg px-3 py-2 text-sm"
            placeholder="Sleep, travel, meds changes, weather, lab timing…"
          />
        </div>
        <div>
          <label className="font-display text-sm font-medium text-ink">
            Intensity (1–10): {intensity}
          </label>
          <input
            type="range"
            min={1}
            max={10}
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            className="mt-2 w-full"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-11 items-center rounded-full bg-ink px-5 font-display text-sm font-medium text-canary"
        >
          Save observation
        </button>
      </form>

      <section className="mt-10">
        <h2 className="font-display text-xl font-medium text-ink">Your notes</h2>
        {mine.length === 0 ? (
          <p className="mt-2 text-sm text-muted">No notes yet on this device.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {mine.map((n) => {
              const topic = topics.find((t) => t.id === n.topicId);
              return (
                <li
                  key={n.id}
                  className="rounded-[var(--radius-lg)] border border-border bg-surface p-4"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="font-medium text-ink">{topic?.name ?? n.topicId}</span>
                    <span>·</span>
                    <span>{n.date}</span>
                    <span>·</span>
                    <span>Intensity {n.intensity}/10</span>
                  </div>
                  <p className="mt-2 text-sm text-ink">{n.observation}</p>
                  <p className="mt-1 text-xs text-muted">{n.context}</p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-medium text-ink">Community examples</h2>
        <p className="mt-1 text-sm text-muted">Seed notes for the practice site (illustrative).</p>
        <ul className="mt-4 space-y-3">
          {experienceNotes.slice(0, 4).map((n) => {
            const topic = topics.find((t) => t.id === n.topicId);
            return (
              <li
                key={n.id}
                className="rounded-[var(--radius-lg)] border border-border bg-bg p-4"
              >
                <div className="text-xs text-muted">
                  {topic?.name} · {n.date} · {n.author}
                </div>
                <p className="mt-2 text-sm text-ink">{n.observation}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
