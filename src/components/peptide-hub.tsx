import { Link } from "@tanstack/react-router";
import { BookOpen, ExternalLink, FileText } from "lucide-react";
import type { NamedPaper, Peptide } from "@/data/peptides";
import { doiUrl, PEPTIDE_CATEGORIES, pubmedArticleUrl, pubmedSearchUrl } from "@/data/peptides";
import type { Topic } from "@/data/community";
import { AminoAcidStrip, CategoryBadge } from "@/components/peptide-meta";

function PaperNote({ paper }: { paper: NamedPaper }) {
  return (
    <article className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-medium leading-snug text-ink">{paper.title}</h3>
          <p className="mt-2 text-sm text-muted">{paper.authors}</p>
          <p className="mt-1 text-xs text-muted">
            {paper.journal} · {paper.year}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-surface-muted px-2.5 py-1 font-display text-[0.65rem] font-medium uppercase tracking-wide text-ink">
          Named paper
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
        <a
          href={doiUrl(paper.doi)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1.5 text-ink-soft transition hover:border-border-strong hover:text-ink"
        >
          DOI {paper.doi}
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
        </a>
        {paper.pmid && (
          <a
            href={pubmedArticleUrl(paper.pmid)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1.5 text-ink-soft transition hover:border-border-strong hover:text-ink"
          >
            PubMed {paper.pmid}
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          </a>
        )}
      </div>

      <dl className="mt-5 space-y-4 text-sm leading-relaxed">
        <div>
          <dt className="font-display font-medium text-ink">What was studied</dt>
          <dd className="mt-1 text-muted">{paper.whatWasStudied}</dd>
        </div>
        <div>
          <dt className="font-display font-medium text-ink">What the paper reported</dt>
          <dd className="mt-1 text-muted">{paper.whatPaperReported}</dd>
        </div>
        <div>
          <dt className="font-display font-medium text-ink">What it did not study</dt>
          <dd className="mt-1 text-muted">{paper.whatItDidNotStudy}</dd>
        </div>
        <div>
          <dt className="font-display font-medium text-ink">Limits</dt>
          <dd className="mt-1 text-muted">{paper.limits}</dd>
        </div>
      </dl>
    </article>
  );
}

/**
 * Observational hub for a Phase 1 peptide topic.
 * No lived-use CTA, no compound score, no invented census.
 */
export function PeptideHub({ topic, peptide }: { topic: Topic; peptide: Peptide }) {
  const category = PEPTIDE_CATEGORIES[peptide.category];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link to="/topics" className="font-display text-sm font-medium text-muted hover:text-ink">
        ← All topics
      </Link>

      <header className="mt-4 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={peptide.category} />
          <span className="rounded-full bg-surface-muted px-2.5 py-1 font-display text-[0.65rem] font-medium uppercase tracking-wide text-ink">
            Observational hub
          </span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-medium text-ink sm:text-4xl">{topic.name}</h1>
        <p className="mt-3 text-lg text-muted">{topic.blurb}</p>
      </header>

      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-5">
          <h2 className="font-display text-lg font-medium text-ink">What this page is</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            A map of <span className="font-medium text-ink">named literature</span> (papers with
            title, authors, and DOI) plus a place for{" "}
            <span className="font-medium text-ink">consented accounts</span> when those texts exist.
            Seed order on the topics index is inventory order — not a ranking of these three
            compounds.
          </p>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-5">
          <h2 className="font-display text-lg font-medium text-ink">What this page is not</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Not a clinic, not a shop, and not advice. It does not recommend use, compare “what
            works,” or score {peptide.shortName} as a treatment. No vendors, buy links, dosing, or
            reconstitution notes live here.
          </p>
        </div>
      </section>

      <section className="mt-4 rounded-[var(--radius-lg)] border border-caution/25 bg-caution-soft/40 p-5">
        <h2 className="font-display text-lg font-medium text-ink">
          Grey-market prevalence = why tracked
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{peptide.prevalenceNote}</p>
      </section>

      <section className="mt-8 overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface">
        <div className="border-b border-border p-5 sm:p-6">
          <div className="text-xs font-medium uppercase tracking-wide text-muted">Biography</div>
          <p className="mt-1 text-sm text-muted">{category.blurb}</p>
        </div>
        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="text-xs font-medium uppercase tracking-wide text-muted">
              Amino-acid sequence
            </div>
            <div className="mt-2">
              <AminoAcidStrip sequence={peptide.sequence} category={peptide.category} />
            </div>
            {peptide.sequenceNote && (
              <p className="mt-2 text-xs leading-relaxed text-muted">{peptide.sequenceNote}</p>
            )}
          </div>
          <div className="space-y-2 text-sm leading-relaxed text-muted">
            <p>
              <span className="font-display font-medium text-ink">Fragment of: </span>
              {peptide.fragmentOf}.
            </p>
            <p>
              <span className="font-display font-medium text-ink">Identified: </span>
              {peptide.discoveredBy}.
            </p>
            <p>{peptide.story}</p>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="inline-flex items-center gap-2 font-display text-xl font-medium text-ink">
              <FileText className="h-5 w-5" strokeWidth={1.7} aria-hidden />
              Research notes
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted">
              Only named papers with a DOI (and title/authors) appear here. Each note stays inside
              that paper: what was studied, what it reported, what it did not study, and limits. No
              compound tomato-meter and no “High quality” badge on {peptide.shortName} itself.
            </p>
          </div>
          <a
            href={pubmedSearchUrl(peptide.pubmedTerm)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            Open live PubMed search
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          </a>
        </div>

        {peptide.papers.length === 0 ? (
          <p className="mt-4 text-muted">No named papers with a verifiable DOI are listed yet.</p>
        ) : (
          <div className="mt-5 space-y-4">
            {peptide.papers.map((paper) => (
              <PaperNote key={paper.doi} paper={paper} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10 rounded-[var(--radius-xl)] border border-dashed border-border bg-surface p-6 sm:p-8">
        <h2 className="inline-flex items-center gap-2 font-display text-xl font-medium text-ink">
          <BookOpen className="h-5 w-5" strokeWidth={1.7} aria-hidden />
          Accounts
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          No consented accounts are on file for {peptide.shortName}. This section stays empty until
          a person agrees to share text here. There is no member census, note count, or review meter
          on this hub — zero means zero, not a demo number.
        </p>
      </section>
    </div>
  );
}
