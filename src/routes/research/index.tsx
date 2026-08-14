import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { studies } from "@/data/studies";
import { StudyCard } from "@/components/study-card";

export const Route = createFileRoute("/research/")({
  component: ResearchPage,
});

function ResearchPage() {
  const [q, setQ] = useState("");
  const [field, setField] = useState("All");

  const fields = useMemo(
    () => ["All", ...Array.from(new Set(studies.map((s) => s.field))).sort()],
    [],
  );

  const filtered = studies.filter((s) => {
    const matchesField = field === "All" || s.field === field;
    const hay = `${s.title} ${s.summary} ${s.field} ${s.claim ?? ""}`.toLowerCase();
    const matchesQ = !q.trim() || hay.includes(q.trim().toLowerCase());
    return matchesField && matchesQ;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Research library
        </h1>
        <p className="mt-3 text-muted">
          Studies and notes with research scores, field icons, and short claim chips. Scores combine
          editorial care with community review — explicitly non-clinical.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search studies or claims…"
          className="h-11 w-full rounded-full border border-border bg-surface px-5 text-fg outline-none ring-canary focus:ring-2 sm:max-w-md"
        />
        <div className="flex flex-wrap gap-2">
          {fields.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setField(f)}
              className={
                field === f
                  ? "rounded-full bg-ink px-3.5 py-2 font-display text-xs font-medium text-canary"
                  : "rounded-full border border-border bg-surface px-3.5 py-2 font-display text-xs font-medium text-ink-soft hover:bg-surface-muted"
              }
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4">
        {filtered.length === 0 ? (
          <p className="text-muted">No studies match that filter.</p>
        ) : (
          filtered.map((s) => <StudyCard key={s.id} study={s} />)
        )}
      </div>
    </div>
  );
}
