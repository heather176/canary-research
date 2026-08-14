import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center gap-4">
        <img
          src="/brand/logo-mark-clean.png"
          alt=""
          className="h-14 w-14 rounded-2xl object-cover shadow-sm ring-1 ring-border"
        />
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            About Canary Research
          </h1>
          <p className="mt-1 text-sm text-muted">Canary Projects · observational only</p>
        </div>
      </div>
      <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
        <p>
          <strong className="font-display font-medium text-ink">Canary Projects</strong> runs a
          citizen-science knowledge marketplace: score studies carefully, log observational notes,
          join topic communities, and contribute to open research calls.
        </p>
        <p>
          We studied platforms like <strong className="font-medium text-ink">PatientsLikeMe</strong>{" "}
          — condition communities, symptom/treatment tracking, peer Q&A, profiles, and research
          participation — then rebuilt the useful pieces for{" "}
          <strong className="font-medium text-ink">non-clinical</strong> participatory research.
        </p>

        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
          <h2 className="font-display text-xl font-medium text-ink">PatientsLikeMe → Canary map</h2>
          <ul className="mt-4 space-y-3 text-base">
            <li>
              <strong className="font-medium text-ink">Condition communities</strong> → Topic hubs
              (PFAS, post-viral, air/water, methods…)
            </li>
            <li>
              <strong className="font-medium text-ink">Symptom / treatment tracking</strong> →
              Observation log with confounds (self-report only)
            </li>
            <li>
              <strong className="font-medium text-ink">Peer Q&A / forums</strong> → Community threads
              per topic
            </li>
            <li>
              <strong className="font-medium text-ink">Profiles & shared data</strong> → Contributor
              profiles + note counts
            </li>
            <li>
              <strong className="font-medium text-ink">Research participation</strong> → Marketplace
              calls (data, review, replication, protocol)
            </li>
            <li>
              <strong className="font-medium text-ink">Insights from others like you</strong> →
              Aggregated notes + scored literature (not care plans)
            </li>
          </ul>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-caution/30 bg-caution-soft/40 p-6">
          <h2 className="font-display text-xl font-medium text-ink">Scoring rule</h2>
          <p className="mt-2 text-base">
            Every study is scored on model/design, controls, sample, transparency, conflicts,
            reproducibility, measurement, and generalizability.{" "}
            <strong className="font-medium text-ink">
              If a dimension detracts (or scores ≤6/10), a written rationale is required.
            </strong>{" "}
            That keeps criticism honest and useful.
          </p>
        </div>

        <p>
          Canary Points reward account setup and observation notes you choose to share — redeemable
          as a discount on Grael products. Not medical advice. Not a clinical program.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/research"
            className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canary"
          >
            Browse research
          </Link>
          <Link
            to="/points"
            className="inline-flex h-11 items-center rounded-full border border-border bg-surface px-5 text-sm font-medium text-ink"
          >
            Canary Points
          </Link>
        </div>
      </div>
    </div>
  );
}
