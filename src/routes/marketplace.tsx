import { createFileRoute } from "@tanstack/react-router";
import { contributions, getTopic } from "@/data/community";
import { cn } from "@/lib/utils";
import { toast, Toaster } from "sonner";

export const Route = createFileRoute("/marketplace")({
  component: MarketplacePage,
});

const kindLabel = {
  data: "Data",
  review: "Review",
  protocol: "Protocol",
  replication: "Replication",
  notes: "Notes",
} as const;

function MarketplacePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Toaster position="top-center" richColors />
      <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        Knowledge marketplace
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Open calls for data, reviews, replications, and observational notes. Rewards are credit,
        co-authorship, and badges — not Canary Points. Points only come from your account and
        observation log. Not medical services.
      </p>

      <div className="mt-8 grid gap-4">
        {contributions.map((c) => {
          const topic = getTopic(c.topicId);
          return (
            <article
              key={c.id}
              className="grid gap-4 rounded-[var(--radius-xl)] border border-border bg-surface p-5 md:grid-cols-[1fr_auto] md:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide">
                  <span className="rounded-full bg-canary-soft px-2.5 py-0.5 text-ink">
                    {kindLabel[c.kind]}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5",
                      c.status === "open" && "bg-fresh-soft text-fresh",
                      c.status === "in progress" && "bg-caution-soft text-caution",
                      c.status === "filled" && "bg-dim-soft text-dim",
                    )}
                  >
                    {c.status}
                  </span>
                  <span className="text-muted">{topic?.name}</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-medium text-ink">{c.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-xs text-ink-soft"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm font-medium text-ink">
                  Reward: <span className="font-normal text-muted">{c.reward}</span>
                </p>
              </div>
              <div className="flex flex-col gap-2 md:items-end">
                <button
                  type="button"
                  disabled={c.status === "filled"}
                  onClick={() => toast.success("Interest recorded. We’ll match you to the call owner.")}
                  className={cn(
                    "inline-flex h-11 items-center justify-center rounded-full px-5 font-display text-sm font-medium",
                    c.status === "filled"
                      ? "cursor-not-allowed bg-surface-muted text-muted"
                      : "bg-ink text-canary",
                  )}
                >
                  {c.status === "filled" ? "Filled" : "I can help"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
