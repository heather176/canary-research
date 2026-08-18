import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getTopic, notesForTopic, threadsForTopic } from "@/data/community";
import { studies } from "@/data/studies";
import { getPeptide, getPeptideSource } from "@/data/peptides";
import { StudyCard } from "@/components/study-card";
import { PeptideProfile } from "@/components/peptide-profile";
import { PeptideSources } from "@/components/peptide-sources";

export const Route = createFileRoute("/topics/$id")({
  component: TopicDetailPage,
});

function TopicDetailPage() {
  const { id } = Route.useParams();
  const topic = getTopic(id);
  if (!topic) throw notFound();

  const notes = notesForTopic(id);
  const topicThreads = threadsForTopic(id);
  const related = studies.filter((s) => s.topicIds.includes(id));

  const peptide = getPeptide(id);
  const peptideSource = getPeptideSource(id);
  const researchScore =
    related.length > 0
      ? Math.round(related.reduce((sum, s) => sum + s.score, 0) / related.length)
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link to="/topics" className="font-display text-sm font-medium text-muted hover:text-ink">
        ← All topics
      </Link>
      <div className="mt-4 max-w-3xl">
        <h1 className="font-display text-3xl font-medium text-ink sm:text-4xl">{topic.name}</h1>
        <p className="mt-3 text-lg text-muted">{topic.blurb}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
          <span className="rounded-full bg-canary-soft px-3 py-1 font-medium text-ink">
            {topic.members} members
          </span>
          <span>{topic.openQuestions} open questions</span>
          <span>{topic.notesLogged} notes logged</span>
        </div>
      </div>

      {peptide && (
        <div className="mt-8 space-y-4">
          <PeptideProfile
            peptide={peptide}
            researchScore={researchScore}
            studyCount={related.length}
          />
          {peptideSource && <PeptideSources peptide={peptide} source={peptideSource} />}
        </div>
      )}

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <h2 className="font-display text-xl font-medium text-ink">Community Q&A</h2>
          <div className="mt-4 space-y-3">
            {topicThreads.map((th) => (
              <article
                key={th.id}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
              >
                <h3 className="font-display font-medium text-ink">{th.title}</h3>
                <p className="mt-2 text-sm text-muted">{th.excerpt}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
                  <span className="font-medium text-ink-soft">{th.author}</span>
                  <span>{th.date}</span>
                  <span>{th.replies} replies</span>
                  {th.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-bg-warm px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
            {topicThreads.length === 0 && (
              <p className="text-muted">No threads yet — start one from Community.</p>
            )}
          </div>

          <h2 className="mt-10 font-display text-xl font-medium text-ink">Lived experience notes</h2>
          <p className="mt-1 text-sm text-muted">
            Self-reported observations with context — not diagnoses or treatment advice.
          </p>
          <div className="mt-4 space-y-3">
            {notes.map((n) => (
              <article
                key={n.id}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-display font-medium text-ink">{n.author}</span>
                  <span className="text-muted">{n.date}</span>
                </div>
                <p className="mt-2 text-muted">{n.observation}</p>
                <p className="mt-2 text-sm text-ink-faint">
                  <span className="font-medium text-ink-soft">Context:</span> {n.context}
                </p>
                {typeof n.intensity === "number" && (
                  <p className="mt-2 text-xs font-medium text-muted">
                    Self-rated intensity: {n.intensity}/10
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {n.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-surface-muted px-2 py-0.5 text-[0.7rem] text-ink-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
            {notes.length === 0 && (
              <p className="text-muted">No notes yet. Add yours in My log.</p>
            )}
          </div>
        </section>

        <aside>
          <h2 className="font-display text-xl font-medium text-ink">Related research</h2>
          <div className="mt-4 grid gap-3">
            {related.map((s) => (
              <StudyCard key={s.id} study={s} />
            ))}
            {related.length === 0 && (
              <p className="text-sm text-muted">No linked studies in the library yet.</p>
            )}
          </div>
          <Link
            to="/log"
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-ink font-display text-sm font-medium text-canary"
          >
            Log an observation
          </Link>
        </aside>
      </div>
    </div>
  );
}
