import { useEffect, useState } from "react";
import { CalendarClock, ExternalLink, RefreshCw } from "lucide-react";
import { addDays, format } from "date-fns";
import type { Peptide, PeptideSource } from "@/data/peptides";
import { PARSE_CADENCE_DAYS, pubmedLinks } from "@/data/peptides";
import { getRefreshedAt, setRefreshedNow } from "@/lib/peptide-refresh";
import { cn } from "@/lib/utils";

/**
 * Literature-source panel for a peptide: live PubMed searches, the last-parsed
 * date + weekly cadence, and a user Refresh button that opens the live results,
 * records a local "last refreshed" time, and shows today's date on its label.
 */
export function PeptideSources({
  peptide,
  source,
}: {
  peptide: Peptide;
  source: PeptideSource;
}) {
  const links = pubmedLinks(source.pubmedTerm);
  const lastParsed = new Date(source.lastParsedAt);
  const nextCheck = addDays(lastParsed, PARSE_CADENCE_DAYS);

  // Date-dependent UI renders only after mount to avoid SSR/client mismatch.
  const [mounted, setMounted] = useState(false);
  const [refreshedAt, setRefreshedAt] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRefreshedAt(getRefreshedAt(peptide.id));
  }, [peptide.id]);

  function handleRefresh() {
    setRefreshing(true);
    // Refresh the peptide "live": open the current PubMed results.
    if (typeof window !== "undefined") {
      window.open(links[0].url, "_blank", "noopener,noreferrer");
    }
    setRefreshedAt(setRefreshedNow(peptide.id));
    window.setTimeout(() => setRefreshing(false), 900);
  }

  const today = new Date();

  return (
    <section className="rounded-[var(--radius-xl)] border border-border bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-medium text-ink">Literature sources</h2>
          <p className="mt-1 max-w-xl text-sm text-muted">
            Live PubMed searches for {peptide.name}. The library summaries are syntheses of this
            literature — open a search to see current results.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className={cn(
            "inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 font-display text-sm font-medium text-canary transition hover:bg-ink-soft disabled:opacity-70",
          )}
          aria-label={`Refresh ${peptide.name} literature live from PubMed`}
        >
          <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} strokeWidth={1.9} />
          {mounted ? `Refresh live · ${format(today, "MMM d, yyyy")}` : "Refresh live"}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1.5 text-xs font-medium text-ink-soft transition hover:border-border-strong hover:text-ink"
          >
            {l.label}
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          </a>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
        <CalendarClock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
        <span>
          Last parsed <span className="font-medium text-ink">{format(lastParsed, "MMM d, yyyy")}</span>
        </span>
        <span className="text-border-strong">·</span>
        <span>checked weekly</span>
        <span className="text-border-strong">·</span>
        <span>
          next <span className="font-medium text-ink">{format(nextCheck, "MMM d, yyyy")}</span>
        </span>
      </div>

      {mounted && refreshedAt && (
        <p className="mt-2 text-xs text-fresh">
          You refreshed this peptide on {format(new Date(refreshedAt), "MMM d, yyyy · p")}.
        </p>
      )}
    </section>
  );
}
