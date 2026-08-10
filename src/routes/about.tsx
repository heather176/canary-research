import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">About Canary Research</h1>
      <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
        <p>
          <strong className="font-display text-ink">Canary Projects</strong> runs a citizen-science
          knowledge marketplace: score studies carefully, log observational notes, join topic
          communities, and contribute to open research calls.
        </p>
        <p>
          We studied platforms like <strong className="text-ink">PatientsLikeMe</strong> — condition
          communities, symptom/treatment tracking, peer Q&A, profiles, and research participation —
          then rebuilt the useful pieces for <strong className="text-ink">non-clinical</strong>{" "}
          participatory research.
        </p>

        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
          <h2 className="font-display text-xl font-semibold text-ink">PatientsLikeMe → Canary map</h2>
          <ul className="mt-4 space-y-3 text-base">
            <li>
              <strong className="text-ink">Condition communities</strong> → Topic hubs (PFAS,
              post-viral, air/water, methods…)
            </li>
            <li>
              <strong className="text-ink">Symptom / treatment tracking</strong> → Observation log
              with confounds (self-report only)
            </li>
            <li>
              <strong className="text-ink">Peer Q&A / forums</strong> → Community threads per topic
            </li>
            <li>
              <strong className="text-ink">Profiles & shared data</strong> → Contributor profiles +
              note counts
            </li>
            <li>
              <strong className="text-ink">Research participation</strong> → Marketplace calls
              (data, review, replication, protocol)
            </li>
            <li>
              <strong className="text-ink">Insights from others like you</strong> → Aggregated notes
              + scored literature (not care plans)
            </li>
          </ul>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-caution/30 bg-caution-soft/40 p-6">
          <h2 className="font-display text-xl font-semibold text-ink">Scoring rule</h2>
          <p className="mt-2 text-base">
            Every study is scored on model/design, controls, sample, transparency, conflicts,
            reproducibility, measurement, and generalizability.{" "}
            <strong className="text-ink">
              If a dimension detracts (or scores ≤6/10), a written rationale is required.
            </strong>{" "}
            Reviewers can flag the same when docking points.
          </p>
        </div>

        <p className="text-base">
          Tone stays quiet and observational. We do not diagnose, prescribe, or sell clinical lab
          services on this layer.{" "}
          <Link to="/marketplace" className="font-semibold text-ink underline">
            Open marketplace
          </Link>{" "}
          ·{" "}
          <Link to="/research" className="font-semibold text-ink underline">
            Research library
          </Link>
        </p>
      </div>
    </div>
  );
}
