import { createFileRoute, Link } from "@tanstack/react-router";
import { communityTopics, peptideTopics, type Topic } from "@/data/community";
import { getPeptide } from "@/data/peptides";
import { AminoAcidStrip, CategoryBadge } from "@/components/peptide-meta";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/topics/")({
  component: TopicsPage,
});

function CommunityTopicCard({ t }: { t: Topic }) {
  return (
    <Link
      to="/topics/$id"
      params={{ id: t.id }}
      className="group rounded-[var(--radius-lg)] border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_12px_30px_-20px_rgba(80,68,88,0.4)]"
    >
      <div
        className={cn(
          "mb-3 inline-flex rounded-full px-2.5 py-1 font-display text-[0.65rem] font-medium uppercase tracking-wide",
          t.color === "canary" && "bg-canary-soft text-ink",
          t.color === "fresh" && "bg-fresh-soft text-fresh",
          t.color === "ink" && "bg-surface-muted text-ink",
        )}
      >
        Community
      </div>
      <h2 className="font-display text-lg font-medium text-ink group-hover:underline">{t.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{t.blurb}</p>
      <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-3 text-xs font-medium text-muted">
        <span>{t.members} members</span>
        <span>{t.openQuestions} questions</span>
        <span>{t.notesLogged} notes</span>
      </div>
    </Link>
  );
}

function PeptideTopicCard({ t }: { t: Topic }) {
  const peptide = getPeptide(t.id);
  return (
    <Link
      to="/topics/$id"
      params={{ id: t.id }}
      className="group rounded-[var(--radius-lg)] border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_12px_30px_-20px_rgba(80,68,88,0.4)]"
    >
      {peptide ? (
        <CategoryBadge category={peptide.category} size="sm" className="mb-3" />
      ) : (
        <div className="mb-3 inline-flex rounded-full bg-surface-muted px-2.5 py-1 font-display text-[0.65rem] font-medium uppercase tracking-wide text-ink">
          Observational hub
        </div>
      )}
      <h2 className="font-display text-lg font-medium text-ink group-hover:underline">{t.name}</h2>
      {peptide && (
        <div className="mt-2.5">
          <AminoAcidStrip sequence={peptide.sequence} category={peptide.category} max={8} size="sm" />
        </div>
      )}
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{t.blurb}</p>
      <div className="mt-4 border-t border-border pt-3 text-xs font-medium text-muted">
        No consented accounts yet · 0 listed
      </div>
    </Link>
  );
}

function TopicsPage() {
  const peptides = peptideTopics();
  const community = communityTopics();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-medium text-ink sm:text-4xl">Topic communities</h1>
      <p className="mt-3 max-w-2xl text-muted">
        PatientsLikeMe-style condition hubs — adapted for <strong className="text-ink">citizen science</strong>:
        shared notes, questions, and research maps. Observational language only; not a clinic.
      </p>

      {peptides.length > 0 && (
        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">
              Peptides (observational hubs)
            </h2>
            <span className="text-sm text-muted">
              First {peptides.length} in seed order — not an efficacy ranking
            </span>
          </div>
          <p className="mt-1 max-w-3xl text-sm text-muted">
            Literature plus a slot for consented accounts. Grey-market prevalence is why a compound
            is tracked — not an endorsement. No compound scores, member census, or shop links.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {peptides.map((t) => (
              <PeptideTopicCard key={t.id} t={t} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <h2 className="font-display text-2xl font-medium tracking-tight text-ink">
          Environmental &amp; health communities
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {community.map((t) => (
            <CommunityTopicCard key={t.id} t={t} />
          ))}
        </div>
      </section>
    </div>
  );
}
