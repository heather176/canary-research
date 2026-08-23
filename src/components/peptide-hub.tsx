import { Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  Beaker,
  BookOpen,
  Brain,
  ExternalLink,
  FlaskConical,
  HeartPulse,
  MapPin,
  Microscope,
  Pill,
  ShieldAlert,
  Stethoscope,
  Syringe,
  TestTube2,
  TrendingUp,
} from "lucide-react";
import type { DiscoveryStep, NamedPaper, Peptide, StudyTopic } from "@/data/peptides";
import {
  doiUrl,
  PEPTIDE_CATEGORIES,
  pubmedArticleUrl,
  pubmedSearchUrl,
  STUDY_TOPIC_LABELS,
} from "@/data/peptides";
import type { Topic } from "@/data/community";
import { AminoAcidStrip, CategoryBadge } from "@/components/peptide-meta";

const TOPIC_ICONS: Record<StudyTopic, LucideIcon> = {
  wound: Stethoscope,
  nerve: Brain,
  gut: Beaker,
  vascular: HeartPulse,
  safety: ShieldAlert,
  pk: TestTube2,
  review: BookOpen,
  translation: Pill,
};

const DISCOVERY_ICONS: LucideIcon[] = [Microscope, FlaskConical, Syringe];

function StudyCard({ paper }: { paper: NamedPaper }) {
  const Icon = TOPIC_ICONS[paper.topic];
  return (
    <article className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius)] border border-border bg-bg">
          <Icon className="h-5 w-5 text-ink-soft" strokeWidth={1.6} aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-border bg-bg px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide text-muted">
              {STUDY_TOPIC_LABELS[paper.topic]}
            </span>
            <span className="text-xs text-muted">{paper.year}</span>
            {paper.safetyRelevant && (
              <span className="inline-flex items-center gap-1 rounded-full border border-caution/30 bg-caution-soft/50 px-2 py-0.5 text-[0.65rem] font-medium text-caution">
                <ShieldAlert className="h-3 w-3" aria-hidden />
                Safety
              </span>
            )}
          </div>
          <h3 className="mt-2 font-display text-lg font-medium leading-snug text-ink">{paper.title}</h3>
          <p className="mt-1.5 text-sm text-muted">
            {paper.authors} · <span className="italic">{paper.journal}</span>
          </p>
        </div>
      </div>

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

      <p className="mt-4 text-sm leading-relaxed text-muted">
        <span className="font-medium text-ink">Reported: </span>
        {paper.whatPaperReported}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-muted">
        <span className="font-medium text-ink-soft">Limits: </span>
        {paper.limits}
      </p>
    </article>
  );
}

function DiscoveryTimeline({ steps }: { steps: DiscoveryStep[] }) {
  return (
    <ol className="relative space-y-0">
      {steps.map((step, i) => {
        const Icon = DISCOVERY_ICONS[i] ?? Microscope;
        const isLast = i === steps.length - 1;
        return (
          <li key={step.year} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast && (
              <span
                className="absolute left-5 top-10 h-[calc(100%-2rem)] w-px bg-border"
                aria-hidden
              />
            )}
            <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface shadow-sm">
              <Icon className="h-4.5 w-4.5 text-ink-soft" strokeWidth={1.6} aria-hidden />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="text-xs font-medium uppercase tracking-wide text-muted">{step.year}</div>
              <h3 className="mt-0.5 font-display text-base font-medium text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.detail}</p>
              {(step.doi || step.pmid) && (
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {step.doi && (
                    <a
                      href={doiUrl(step.doi)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ink underline-offset-2 hover:underline"
                    >
                      Source
                    </a>
                  )}
                  {step.pmid && (
                    <a
                      href={pubmedArticleUrl(step.pmid)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ink underline-offset-2 hover:underline"
                    >
                      PubMed
                    </a>
                  )}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Product profile: discovery, cited studies, safety, member reviews. */
export function PeptideHub({ topic, peptide }: { topic: Topic; peptide: Peptide }) {
  const category = PEPTIDE_CATEGORIES[peptide.category];
  const safetyStudies = peptide.papers.filter((p) => p.safetyRelevant);
  const decadeStudies = [...peptide.papers].sort((a, b) => b.year - a.year);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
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
      </header>

      {/* Research snapshot */}
      <section className="mt-8 rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
        <h2 className="inline-flex items-center gap-2 font-display text-xl font-medium text-ink">
          <TrendingUp className="h-5 w-5 text-ink-soft" strokeWidth={1.7} aria-hidden />
          Research summary
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">{peptide.research.summary}</p>
        <div className="mt-5 rounded-[var(--radius)] border border-border bg-bg p-4">
          <h3 className="inline-flex items-center gap-2 text-sm font-medium text-ink">
            <MapPin className="h-4 w-4 text-ink-soft" strokeWidth={1.7} aria-hidden />
            Where we are
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{peptide.research.whereWeAre}</p>
        </div>
        <ul className="mt-4 space-y-2">
          {peptide.research.gaps.map((gap) => (
            <li key={gap} className="flex gap-2 text-sm text-muted">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-caution"
                strokeWidth={1.7}
                aria-hidden
              />
              {gap}
            </li>
          ))}
        </ul>
      </section>

      {/* Discovery */}
      <section className="mt-10">
        <h2 className="inline-flex items-center gap-2 font-display text-xl font-medium text-ink">
          <Microscope className="h-5 w-5 text-ink-soft" strokeWidth={1.7} aria-hidden />
          How it was found
        </h2>
        <p className="mt-1 text-sm text-muted">
          From gastric-juice isolation to regulated toxicology — key milestones, not a product endorsement.
        </p>
        <div className="mt-5 rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
          <DiscoveryTimeline steps={peptide.discovery} />
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
          <div>
            <span className="font-medium text-ink">Sequence </span>
            <AminoAcidStrip sequence={peptide.sequence} category={peptide.category} max={10} size="sm" />
          </div>
          <p className="max-w-xl">
            {category.blurb} Fragment of {peptide.fragmentOf}. {peptide.story}
          </p>
        </div>
      </section>

      {/* Safety */}
      <section className="mt-10 rounded-[var(--radius-lg)] border border-caution/25 bg-surface p-5 sm:p-6">
        <h2 className="inline-flex items-center gap-2 font-display text-xl font-medium text-ink">
          <ShieldAlert className="h-5 w-5 text-caution" strokeWidth={1.7} aria-hidden />
          Safety & side-effect studies
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Peer-reviewed toxicology and reviews that discuss adverse signals. Animal tolerance does not
          mean a grey-market vial is safe for you.
        </p>
        <div className="mt-4 space-y-3">
          {safetyStudies.map((paper) => (
            <div
              key={paper.doi}
              className="rounded-[var(--radius)] border border-border bg-bg p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-caution" strokeWidth={1.7} aria-hidden />
                <span className="font-medium text-ink">{paper.year}</span>
                <span className="text-sm text-muted">{paper.journal}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{paper.whatPaperReported}</p>
              <div className="mt-2 flex gap-3 text-xs font-medium">
                <a
                  href={doiUrl(paper.doi)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline-offset-2 hover:underline"
                >
                  DOI
                </a>
                {paper.pmid && (
                  <a
                    href={pubmedArticleUrl(paper.pmid)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline-offset-2 hover:underline"
                  >
                    PubMed
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Reviews also note injection-site pain or irritation with certain formulations. A Phase I
          trial (NCT02637284) was registered in 2015; results were not posted to ClinicalTrials.gov.
        </p>
      </section>

      {/* Ten studies */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="inline-flex items-center gap-2 font-display text-xl font-medium text-ink">
              <BookOpen className="h-5 w-5 text-ink-soft" strokeWidth={1.7} aria-hidden />
              Key studies (last 10 years)
            </h2>
            <p className="mt-1 text-sm text-muted">
              Ten named papers from 2017–2026 — animal models and reviews unless noted.
            </p>
          </div>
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
        <div className="mt-5 space-y-4">
          {decadeStudies.map((paper) => (
            <StudyCard key={paper.doi} paper={paper} />
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-[var(--radius-lg)] border border-dashed border-border bg-surface p-6">
        <h2 className="font-display text-xl font-medium text-ink">Member reviews</h2>
        <p className="mt-2 text-sm text-muted">
          No consented reviews yet for {peptide.shortName}. Consumer experiences would appear here —
          separate from the cited studies above.
        </p>
        <p className="mt-2 text-xs text-muted">{peptide.prevalenceNote}</p>
      </section>
    </div>
  );
}
