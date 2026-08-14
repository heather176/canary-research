import { MediaThumb, newsThumbMeta } from "@/components/media-thumb";
import type { NewsItem } from "@/data/studies";
import { cn } from "@/lib/utils";

export function NewsCard({
  item,
  className,
}: {
  item: NewsItem;
  className?: string;
}) {
  const { icon, tone } = newsThumbMeta(item.tag);

  return (
    <article
      className={cn(
        "flex gap-3 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface p-3 sm:gap-4 sm:p-4",
        className,
      )}
    >
      <MediaThumb
        icon={icon}
        label={item.tag}
        claim={item.claim ?? item.title}
        tone={tone}
        size="md"
        className="hidden w-[6.5rem] shrink-0 sm:flex sm:min-h-[6.5rem]"
      />
      <div className="min-w-0 flex-1 py-0.5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-muted">
          <span className="rounded-full bg-canary-soft px-2.5 py-0.5 font-display text-[0.7rem] font-medium text-ink">
            {item.tag}
          </span>
          <span>{item.date}</span>
        </div>
        <h3 className="mt-2 font-display text-[1.05rem] font-medium leading-snug text-ink">
          {item.title}
        </h3>
        {item.claim ? (
          <p className="mt-1.5 inline-flex rounded-md bg-bg-warm px-2 py-1 font-display text-xs font-medium text-ink-soft">
            {item.claim}
          </p>
        ) : null}
        <p className="mt-2 text-sm font-normal leading-relaxed text-muted">{item.blurb}</p>
      </div>
    </article>
  );
}
