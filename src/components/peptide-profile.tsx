import { FlaskConical, Microscope, Users } from "lucide-react";
import type { Peptide } from "@/data/peptides";
import { PEPTIDE_CATEGORIES, PRECLINICAL_INDEX_MAX } from "@/data/peptides";
import { scoreLabel } from "@/data/studies";
import { CATEGORY_STYLE, CategoryBadge } from "@/components/peptide-meta";
import { AminoAcidLegend, AminoAcidMotif } from "@/components/amino-acid-motif";
import { cn } from "@/lib/utils";

/**
 * Compound profile shown at the top of a peptide topic hub: category (color +
 * icon), the amino-acid sequence icon, a short discovery story, and three
 * distinct signals — a large-scale pre-clinical index, the formal 0–100
 * research score, and a provisional pseudo-clinical community signal.
 */
export function PeptideProfile({
  peptide,
  researchScore,
  studyCount,
}: {
  peptide: Peptide;
  researchScore: number | null;
  studyCount: number;
}) {
  const cat = CATEGORY_STYLE[peptide.category];
  const preclinicalPct = Math.min(100, (peptide.preclinicalIndex / PRECLINICAL_INDEX_MAX) * 100);

  return (
    <section className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border p-5 sm:p-6">
        <CategoryBadge category={peptide.category} />
        <span className="text-xs text-muted">{PEPTIDE_CATEGORIES[peptide.category].blurb}</span>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="label-caps text-muted">Amino-acid sequence</div>
          <div className="mt-2.5">
            <AminoAcidMotif sequence={peptide.sequence} more={peptide.sequenceMore} />
          </div>
          <AminoAcidLegend sequence={peptide.sequence} className="mt-3" />
          {peptide.sequenceNote && (
            <p className="mt-2 text-xs leading-relaxed text-muted">{peptide.sequenceNote}</p>
          )}

          <div className="mt-5 space-y-1.5 text-sm">
            <p className="text-muted">
              <span className="font-display font-medium text-ink">Fragment of: </span>
              {peptide.fragmentOf}.
            </p>
            <p className="text-muted">
              <span className="font-display font-medium text-ink">Identified: </span>
              {peptide.discoveredBy}.
            </p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">{peptide.story}</p>
        </div>

        <div className="grid content-start gap-3">
          <div className={cn("rounded-[var(--radius-lg)] border border-border p-4", cat.softBg)}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink">
                <Microscope className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden />
                Pre-clinical index
              </span>
              <span className="text-xs text-muted">/ {PRECLINICAL_INDEX_MAX}</span>
            </div>
            <div className={cn("mt-1 font-display text-4xl font-semibold tabular-nums", cat.text)}>
              {peptide.preclinicalIndex}
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface/80">
              <div className={cn("h-full rounded-full", cat.dot)} style={{ width: `${preclinicalPct}%` }} />
            </div>
            <p className="mt-2 text-[0.7rem] leading-relaxed text-muted">
              Weight of pre-clinical (mostly animal / in-vitro) evidence. Not a clinical outcome.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink">
                <FlaskConical className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden />
                Research
              </span>
              <div className="mt-1 font-display text-2xl font-semibold tabular-nums text-ink">
                {researchScore ?? "—"}
                {researchScore != null && <span className="text-sm font-normal text-muted">/100</span>}
              </div>
              <p className="text-[0.7rem] leading-relaxed text-muted">
                {researchScore != null
                  ? `${scoreLabel(researchScore)} · ${studyCount} ${studyCount === 1 ? "study" : "studies"} · formal score`
                  : "No scored studies yet"}
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-caution/30 bg-caution-soft/30 p-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink">
                <Users className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden />
                Community
              </span>
              <div className="mt-1 font-display text-2xl font-semibold tabular-nums text-ink">
                {peptide.communitySignal}
                <span className="text-sm font-normal text-muted">/100</span>
              </div>
              <p className="text-[0.7rem] leading-relaxed text-muted">
                Pseudo-clinical · provisional · {peptide.communityReports.toLocaleString()} user
                reports. Not a formal research score.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
