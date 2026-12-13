import { Icon } from "@/components/UI/Icon";
import { SectionIntro } from "@/components/UI/SectionIntro";
import type { GoogleReviews } from "@/data/reviews";

const cardClass =
  "rounded-[18px] border border-white/[0.08] bg-card p-8";

/**
 * "What customers say". Renders nothing until there is a Google rating or at
 * least one real review in src/data/reviews.ts.
 */
export function ReviewsSection({ data }: { data: GoogleReviews }) {
  const hasRating = typeof data.rating === "number" && typeof data.count === "number";
  if (!hasRating && data.reviews.length === 0) return null;

  return (
    <section
      aria-labelledby="reviews-h"
      className="border-y border-white/[0.06] bg-band"
    >
      <div className="container-site flex flex-col gap-12 py-section">
        <SectionIntro
          eyebrow="Reviews"
          title="What customers say."
          titleId="reviews-h"
          aside="From 1 Stop customers on Google."
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-5">
          {hasRating && (
            <div className={`${cardClass} flex flex-col gap-4`}>
              <span className="text-sm font-semibold leading-[1.4] text-muted">Google rating</span>
              <span className="font-display text-[56px] font-bold leading-none tracking-[-0.03em] text-ink">
                {data.rating}
              </span>
              <span className="text-[15px] leading-[1.5] text-muted">
                out of 5 from {data.count} reviews
              </span>
              {data.url && (
                <a
                  href={data.url}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-ink no-underline"
                >
                  Read reviews on Google
                  <Icon name="arrowRight" size={16} strokeWidth={2} />
                </a>
              )}
            </div>
          )}
          {data.reviews.map((review) => (
            <figure
              key={`${review.author}-${review.quote.slice(0, 24)}`}
              className={`${cardClass} m-0 flex flex-col justify-between gap-6`}
            >
              <blockquote className="m-0 text-[17px] leading-[1.6] text-ink">
                “{review.quote}”
              </blockquote>
              <figcaption className="flex flex-col gap-1">
                <span className="text-[15px] font-semibold leading-[1.4] text-ink">
                  {review.author}
                </span>
                <span className="text-sm leading-[1.4] text-muted">
                  {review.town ? `${review.town} · Google review` : "Google review"}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
