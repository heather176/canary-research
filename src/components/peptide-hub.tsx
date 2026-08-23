import { Link } from "@tanstack/react-router";
import { ExternalLink, FileText } from "lucide-react";
import type { NamedPaper, Peptide } from "@/data/peptides";
import { doiUrl, PEPTIDE_CATEGORIES, pubmedArticleUrl, pubmedSearchUrl } from "@/data/peptides";
import type { Topic } from "@/data/community";
import { AminoAcidStrip, CategoryBadge } from "@/components/peptide-meta";

function PaperNote({ paper }: { paper: NamedPaper }) {
  return (
    <article className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
      <h3 className="font-display text-lg font-medium leading-snug text-ink">{paper.title}</h3>
      <p className="mt-2 text-sm text-muted">
        {paper.authors} · {paper.journal}, {paper.year}
      </p>

      <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
        <a
          href={doiUrl(paper.doi)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1.5 text-ink-soft transition hover:border-border-strong hover:text-ink"
        >
          DOI
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
        </a>
        {paper.pmid && (
          <a
            href={pubmedArticleUrl(paper.pmid)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1.5 text-ink-soft transition hover:border-border-strong hover:text-ink"
          >
            PubMed
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          </a>
        )}
      </div>

      <dl className="mt-4 space-y-3 text-sm leading-relaxed">
        <div>
          <dt className="font-medium text-ink">Study</dt>
          <dd className="mt-0.5 text-muted">{paper.whatWasStudied}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">Reported</dt>
          <dd className="mt-0.5 text-muted">{paper.whatPaperReported}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">Limits</dt>
          <dd className="mt-0.5 text-muted">{paper.limits}</dd>
        </div>
      </dl>
    </article>
  );
}

/** Product profile: cited studies + slot for consented member reviews. */
export function PeptideHub({ topic, peptide }: { topic: Topic; peptide: Peptide }) {
  const category = PEPTIDE_CATEGORIES[peptide.category];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link to="/topics" className="text-sm font-medium text-muted hover:text-ink">
        ← Products
      </Link>

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={peptide.category} />
          <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wide text-muted">
            Member reviews
          </span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{topic.name}</h1>
        <p className="mt-3 text-muted">{topic.blurb}</p>
        <p className="mt-3 rounded-[var(--radius)] border border-border bg-surface px-4 py-3 text-sm text-muted">
          Consumer-style reviews for a health product category — grounded in named studies, not
          clinic claims. No dosing, vendors, or “works for me” scores yet.
        </p>
      </header>

      <section className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
        <div className="text-xs font-medium uppercase tracking-wide text-muted">About this compound</div>
        <p className="mt-2 text-sm text-muted">{category.blurb}</p>
        <div className="mt-4">
          <div className="text-xs font-medium uppercase tracking-wide text-muted">Sequence</div>
          <div className="mt-2">
            <AminoAcidStrip sequence={peptide.sequence} category={peptide.category} />
          </div>
          {peptide.sequenceNote && (
            <p className="mt-2 text-xs text-muted">{peptide.sequenceNote}</p>
          )}
        </div>
        <p className="mt-4 text-sm text-muted">
          <span className="font-medium text-ink">Fragment of </span>
          {peptide.fragmentOf}. Identified by {peptide.discoveredBy}. {peptide.story}
        </p>
        <p className="mt-3 text-sm text-muted">{peptide.prevalenceNote}</p>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="inline-flex items-center gap-2 font-display text-xl font-medium text-ink">
            <FileText className="h-5 w-5" strokeWidth={1.7} aria-hidden />
            Cited studies
          </h2>
          <a
            href={pubmedSearchUrl(peptide.pubmedTerm)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            PubMed search
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          </a>
        </div>

        <div className="mt-4 space-y-4">
          {peptide.papers.map((paper) => (
            <PaperNote key={paper.doi} paper={paper} />
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-[var(--radius-lg)] border border-dashed border-border bg-surface p-6">
        <h2 className="font-display text-xl font-medium text-ink">Member reviews</h2>
        <p className="mt-2 text-sm text-muted">
          No consented reviews yet for {peptide.shortName}. This section stays empty until members
          agree to share their experience.
        </p>
      </section>
    </div>
  );
}
