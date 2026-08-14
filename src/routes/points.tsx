import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { BadgeCheck, Gift, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { toast, Toaster } from "sonner";
import {
  MIN_REDEEM_POINTS,
  POINTS_PER_DOLLAR,
  pointsToUsd,
  type PointsState,
} from "@/data/grael-points";
import {
  allActionStatus,
  createPracticeAccount,
  loadPointsState,
  redeemPoints,
  verifyPracticeEmail,
} from "@/lib/grael-points-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/points")({
  component: PointsPage,
});

function PointsPage() {
  const [state, setState] = useState<PointsState | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [redeemPts, setRedeemPts] = useState(MIN_REDEEM_POINTS);

  useEffect(() => {
    setState(loadPointsState());
  }, []);

  const status = useMemo(() => (state ? allActionStatus(state) : []), [state]);

  if (!state) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-muted">Loading points…</div>
    );
  }

  function refresh(next: PointsState) {
    setState(next);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Toaster position="top-center" richColors />

      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-[0.05em] text-ink">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
          Canary Points
        </div>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Account + observation log → Grael discount
        </h1>
        <p className="mt-3 text-muted leading-relaxed">
          Canary Points only for setting up an account and sharing observation notes. Redeem them as
          a <span className="font-medium text-ink">discount on Grael products</span> when you order.
          Nothing else awards points on this practice site.
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted">
            <Wallet className="h-4 w-4" strokeWidth={1.75} /> Balance
          </div>
          <div className="mt-2 font-display text-3xl font-medium tabular-nums text-ink">
            {state.balance}
            <span className="ml-1 text-base text-muted">pts</span>
          </div>
          <p className="mt-1 text-sm text-muted">
            ≈ ${pointsToUsd(state.balance)} off Grael · {POINTS_PER_DOLLAR} pts = $1
          </p>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-muted">Lifetime earned</div>
          <div className="mt-2 font-display text-2xl font-medium tabular-nums text-ink">
            {state.lifetimeEarned}
          </div>
          <p className="mt-1 text-sm text-muted">Redeemed {state.lifetimeRedeemed} pts</p>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-border bg-canary-soft/60 p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-ink-soft">Account</div>
          <div className="mt-2 font-display text-lg font-medium text-ink">
            {state.accountEmail ?? "Not linked"}
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
            {state.emailVerified ? (
              <>
                <BadgeCheck className="h-4 w-4 text-fresh" strokeWidth={1.75} /> Email verified
              </>
            ) : (
              "Verify email to redeem"
            )}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="space-y-6">
          {!state.accountEmail ? (
            <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
              <h2 className="font-display text-xl font-medium text-ink">Create practice account</h2>
              <p className="mt-2 text-sm text-muted">+100 pts · stored in this browser for the demo.</p>
              <form
                className="mt-4 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const r = createPracticeAccount(state, email, name);
                  refresh(r.state);
                  if (r.ok) toast.success(r.message);
                  else toast.error(r.message);
                }}
              >
                <label className="block text-sm font-medium text-ink">
                  Display name
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-border bg-bg px-3"
                    placeholder="Preferred name"
                  />
                </label>
                <label className="block text-sm font-medium text-ink">
                  Email
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-border bg-bg px-3"
                    placeholder="you@example.com"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canary"
                >
                  Create account · +100 pts
                </button>
              </form>
            </section>
          ) : (
            <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
              <h2 className="font-display text-xl font-medium text-ink">Your account</h2>
              <p className="mt-2 text-sm text-muted">
                {state.displayName} · {state.accountEmail}
              </p>
              {!state.emailVerified ? (
                <button
                  type="button"
                  className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-canary"
                  onClick={() => {
                    const r = verifyPracticeEmail(state);
                    refresh(r.state);
                    if (r.ok) toast.success(r.message);
                    else toast.error(r.message);
                  }}
                >
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                  Verify email · +50 pts
                </button>
              ) : (
                <p className="mt-3 text-sm text-fresh">Email verified · ready to redeem</p>
              )}
              <div className="mt-4">
                <Link
                  to="/log"
                  className="inline-flex h-10 items-center rounded-full border border-border bg-bg px-4 text-sm font-medium text-ink hover:bg-surface-muted"
                >
                  Go to My log → earn notes
                </Link>
              </div>
            </section>
          )}

          {/* Simple action table — only these four */}
          <section className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
            <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-border bg-ink px-5 py-3 text-sm font-medium text-canary">
              <span>Action</span>
              <span>Points</span>
            </div>
            <ul>
              {status.map(({ action, remaining }, i) => (
                <li
                  key={action.id}
                  className={cn(
                    "grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-3.5 text-sm",
                    i < status.length - 1 && "border-b border-border",
                  )}
                >
                  <div>
                    <div className="font-medium text-ink">{action.title}</div>
                    {remaining != null && remaining === 0 ? (
                      <div className="mt-0.5 text-xs text-fresh">Done</div>
                    ) : action.id === "log_observation" ? (
                      <div className="mt-0.5 text-xs text-muted">
                        Via{" "}
                        <Link to="/log" className="underline-offset-2 hover:underline">
                          My log
                        </Link>
                        {remaining != null ? ` · ${remaining} left` : null}
                      </div>
                    ) : remaining != null && remaining > 0 ? (
                      <div className="mt-0.5 text-xs text-muted">Available</div>
                    ) : null}
                  </div>
                  <div className="font-display font-medium tabular-nums text-ink">
                    {action.id === "log_observation" ? `+${action.points} each` : `+${action.points}`}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-[var(--radius-lg)] border border-border bg-bg-warm p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-ink" strokeWidth={1.75} />
              <h2 className="font-display text-xl font-medium text-ink">
                Redeem for Grael product discount
              </h2>
            </div>
            <p className="mt-2 text-sm text-muted">
              Min {MIN_REDEEM_POINTS} pts (${pointsToUsd(MIN_REDEEM_POINTS)}). Practice code for
              Grael checkout when Stripe is wired.
            </p>
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <label className="text-sm font-medium text-ink">
                Points to redeem
                <input
                  type="number"
                  min={MIN_REDEEM_POINTS}
                  step={POINTS_PER_DOLLAR}
                  max={Math.max(state.balance, MIN_REDEEM_POINTS)}
                  value={redeemPts}
                  onChange={(e) => setRedeemPts(Number(e.target.value))}
                  className="mt-1 h-11 w-36 rounded-xl border border-border bg-surface px-3"
                />
              </label>
              <div className="pb-2 text-sm text-muted">→ ${pointsToUsd(redeemPts)} off Grael</div>
              <button
                type="button"
                className="h-11 rounded-full bg-ink px-5 text-sm font-medium text-canary"
                onClick={() => {
                  const r = redeemPoints(state, redeemPts);
                  refresh(r.state);
                  if (r.ok) toast.success(`${r.message}${r.code ? ` · ${r.code}` : ""}`);
                  else toast.error(r.message);
                }}
              >
                Redeem for Grael
              </button>
            </div>
            {state.lastRedeemCode ? (
              <div className="mt-4 rounded-xl border border-border bg-surface p-4">
                <div className="text-xs font-medium uppercase tracking-wide text-muted">
                  Latest Grael discount code
                </div>
                <div className="mt-1 font-display text-lg font-medium tracking-wide text-ink">
                  {state.lastRedeemCode}
                </div>
              </div>
            ) : null}
          </section>

          <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-5">
            <h2 className="font-display text-lg font-medium text-ink">Recent activity</h2>
            {state.ledger.length === 0 ? (
              <p className="mt-2 text-sm text-muted">No points yet — create an account to start.</p>
            ) : (
              <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto">
                {state.ledger.map((e) => (
                  <li
                    key={e.id}
                    className="flex items-start justify-between gap-3 border-b border-border/70 py-2 text-sm last:border-0"
                  >
                    <div>
                      <div className="text-ink">{e.label}</div>
                      <div className="text-xs text-muted">{e.at.slice(0, 10)}</div>
                    </div>
                    <span
                      className={cn(
                        "font-display font-medium tabular-nums",
                        e.points >= 0 ? "text-fresh" : "text-caution",
                      )}
                    >
                      {e.points >= 0 ? "+" : ""}
                      {e.points}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted">
        Points only for account setup and observation notes shared on Canary. Redeemed credits apply
        as discounts on eligible Grael RUO product orders. Not a health program and not payment for
        medical information.
      </p>
    </div>
  );
}
