import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/research", label: "Research" },
  { to: "/topics", label: "Topics" },
  { to: "/community", label: "Community" },
  { to: "/marketplace", label: "Marketplace" },
  { to: "/log", label: "My log" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/90 backdrop-blur-md pt-[var(--grok-banner-h,0px)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src="/brand/logo-mark.png"
            alt=""
            className="h-11 w-11 rounded-[0.9rem] object-cover shadow-sm ring-1 ring-border"
          />
          <div className="min-w-0 leading-tight">
            <div className="font-display text-[1.05rem] font-bold tracking-tight text-ink">
              Canary Research
            </div>
            <div className="truncate text-xs text-muted">Citizen science knowledge marketplace</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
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
                  "rounded-full px-2.5 py-2 font-display text-[0.8rem] font-medium transition xl:px-3 xl:text-sm",
                  active
                    ? "bg-canary text-ink"
                    : "text-ink-soft hover:bg-surface-muted hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-surface px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-[var(--radius)] px-3 py-3 font-display text-base font-medium text-ink hover:bg-bg-warm"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/donate"
              onClick={() => setOpen(false)}
              className="rounded-[var(--radius)] px-3 py-3 font-display text-base font-medium text-ink hover:bg-bg-warm"
            >
              Support
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
