import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-bg-warm">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/brand/logo-mark.png"
              alt=""
              className="h-10 w-10 rounded-[0.8rem] object-cover ring-1 ring-border"
            />
            <div className="font-display font-bold text-ink">The Canary Projects</div>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Citizen-science knowledge marketplace. Observational research, scored literature,
            community notes — not a clinical or diagnostic facility.
          </p>
        </div>
        <div>
          <div className="font-display text-sm font-semibold text-ink">Explore</div>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link to="/research" className="hover:text-ink">
                Research library
              </Link>
            </li>
            <li>
              <Link to="/topics" className="hover:text-ink">
                Topics
              </Link>
            </li>
            <li>
              <Link to="/marketplace" className="hover:text-ink">
                Marketplace
              </Link>
            </li>
            <li>
              <Link to="/log" className="hover:text-ink">
                My log
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-display text-sm font-semibold text-ink">Org</div>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link to="/about" className="hover:text-ink">
                Mission
              </Link>
            </li>
            <li>
              <Link to="/community" className="hover:text-ink">
                Community
              </Link>
            </li>
            <li>
              <Link to="/donate" className="hover:text-ink">
                Support research
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/80 px-4 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} Canary Projects · Practice site · Observational only
      </div>
    </footer>
  );
}
