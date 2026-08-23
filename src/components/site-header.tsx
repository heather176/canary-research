import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { loadPointsState } from "@/lib/grael-points-store";

const nav = [
  { to: "/", label: "Home" },
  { to: "/research", label: "Research" },
  { to: "/topics", label: "Topics" },
  { to: "/community", label: "Community" },
  { to: "/marketplace", label: "Marketplace" },
  { to: "/log", label: "My log" },
  { to: "/points", label: "Points" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    setBalance(loadPointsState().balance);
    const onFocus = () => setBalance(loadPointsState().balance);
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/85 backdrop-blur-md pt-[var(--grok-banner-h,0px)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <img
            src="/brand/logo-mark-clean.png"
            alt="Canary Projects"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-[0.85rem] object-cover shadow-sm ring-1 ring-border/80"
          />
          <div className="min-w-0 leading-tight">
            <div className="font-display text-[1.05rem] font-medium tracking-tight text-ink sm:text-[1.1rem]">
              Canary Research
            </div>
            <div className="hidden truncate text-[0.7rem] font-normal tracking-wide text-muted sm:block">
              Independent reviews for health products
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {nav.map((item) => {
            const active =
              item.to === "/"
                ? pathname === "/"
                : pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-full px-2.5 py-2 text-[0.8125rem] font-medium tracking-tight transition",
                  active
                    ? "bg-canary text-ink shadow-sm"
                    : "text-ink-soft hover:bg-surface-muted hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/points"
            className="hidden rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium tabular-nums text-ink shadow-sm sm:inline-flex"
          >
            {balance != null ? `${balance} pts` : "Points"}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-border bg-bg px-4 py-3 xl:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {nav.map((item) => {
              const active =
                item.to === "/"
                  ? pathname === "/"
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-sm font-medium",
                    active ? "bg-canary text-ink" : "text-ink-soft hover:bg-surface-muted",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
