import { createFileRoute, Link } from "@tanstack/react-router";
import { members, threads, topics } from "@/data/community";

export const Route = createFileRoute("/community")({
  component: CommunityPage,
});

function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-medium text-ink sm:text-4xl">Community</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Peer support and research discussion inspired by PatientsLikeMe — reframed for{" "}
        <strong className="text-ink">shared learning and citizen science</strong>, not clinical care.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Topic communities", value: String(topics.length), to: "/topics" as const },
          { label: "Open threads", value: String(threads.length), to: "/topics" as const },
          { label: "Active contributors", value: String(members.length), to: "/marketplace" as const },
        ].map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 hover:border-border-strong"
          >
            <div className="font-display text-3xl font-medium text-ink">{s.value}</div>
            <div className="mt-1 text-sm text-muted">{s.label}</div>
          </Link>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="font-display text-xl font-medium text-ink">Latest discussions</h2>
        <div className="mt-4 space-y-3">
          {threads.map((th) => {
            const topic = topics.find((t) => t.id === th.topicId);
            return (
              <Link
                key={th.id}
                to="/topics/$id"
                params={{ id: th.topicId }}
                className="block rounded-[var(--radius-lg)] border border-border bg-surface p-5 hover:border-border-strong"
              >
                <div className="text-xs font-medium uppercase tracking-wide text-muted">
                  {topic?.name}
                </div>
                <h3 className="mt-1 font-display text-lg font-medium text-ink">{th.title}</h3>
                <p className="mt-2 text-sm text-muted">{th.excerpt}</p>
                <div className="mt-3 text-xs text-muted">
                  {th.author} · {th.date} · {th.replies} replies
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-xl font-medium text-ink">Contributor profiles</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {members.map((m) => (
            <div
              key={m.id}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-canary font-display text-lg font-medium text-ink">
                {m.name.charAt(0)}
              </div>
              <h3 className="mt-3 font-display font-medium text-ink">{m.name}</h3>
              <p className="mt-2 text-sm text-muted">{m.bio}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {m.focus.map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-bg-warm px-2 py-0.5 text-[0.7rem] text-ink-soft"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3 text-center text-xs text-muted">
                <div>
                  <div className="font-display text-base font-medium text-ink">{m.contributions}</div>
                  contrib
                </div>
                <div>
                  <div className="font-display text-base font-medium text-ink">{m.reviews}</div>
                  reviews
                </div>
                <div>
                  <div className="font-display text-base font-medium text-ink">{m.notes}</div>
                  notes
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
