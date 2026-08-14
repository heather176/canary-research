import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border/80 bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <img
              src="/brand/logo-mark-clean.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-cover ring-1 ring-border/80"
            />
            <span className="font-display text-sm font-medium tracking-tight text-ink">
              Canary Projects
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Citizen science knowledge marketplace — score research, share observations, earn Canary
            Points toward Grael product discounts.
          </p>
        </div>
        <div>
          <div className="text-xs font-medium uppercase tracking-[0.06em] text-ink">Explore</div>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link to="/research" className="transition hover:text-ink">
                Research library
              </Link>
            </li>
            <li>
              <Link to="/topics" className="transition hover:text-ink">
                Topics
              </Link>
            </li>
            <li>
              <Link to="/marketplace" className="transition hover:text-ink">
                Marketplace
              </Link>
            </li>
            <li>
              <Link to="/log" className="transition hover:text-ink">
                My log
              </Link>
            </li>
            <li>
              <Link to="/points" className="transition hover:text-ink">
                Canary Points
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-medium uppercase tracking-[0.06em] text-ink">Org</div>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link to="/about" className="transition hover:text-ink">
                About
              </Link>
            </li>
            <li>
              <Link to="/news" className="transition hover:text-ink">
                News
              </Link>
            </li>
            <li>
              <Link to="/donate" className="transition hover:text-ink">
                Donate
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/80 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} Canary Projects · Observational only · Canary Points redeem as
        discounts on Grael products
      </div>
    </footer>
  );
}
