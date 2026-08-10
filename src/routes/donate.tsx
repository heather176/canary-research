import { createFileRoute } from "@tanstack/react-router";
import { HeartHandshake } from "lucide-react";

export const Route = createFileRoute("/donate")({
  component: DonatePage,
});

function DonatePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="rounded-[var(--radius-xl)] border border-border bg-surface p-8 text-center shadow-[0_20px_50px_-35px_rgba(80,68,88,0.4)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-canary-soft text-ink">
          <HeartHandshake className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-ink">Support research</h1>
        <p className="mt-3 text-muted leading-relaxed">
          Donations will help fund library curation, review moderation, and open observational
          research notes. Payment is not live on this practice site yet — Stripe can be wired
          when the domain is restored.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {["$25", "$50", "$100"].map((amt) => (
            <button
              key={amt}
              type="button"
              disabled
              className="h-12 rounded-full border border-border bg-bg font-display font-semibold text-ink-soft opacity-70"
            >
              {amt}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled
          className="mt-4 h-12 w-full rounded-full bg-ink font-display text-sm font-semibold text-canary opacity-70"
        >
          Donate (coming soon)
        </button>
        <p className="mt-4 text-xs text-muted">
          Canary Projects is a nonprofit research layer — not a clinical service.
        </p>
      </div>
    </div>
  );
}
