import { Icon } from "@/components/UI/Icon";
import { SectionIntro } from "@/components/UI/SectionIntro";
import type { GoogleReviews } from "@/data/reviews";

const cardClass =
  "rounded-[18px] border border-white/[0.08] bg-card p-8";

/**
 * "What customers say". In production it renders nothing until there is a
 * Google rating or at least one real review in src/data/reviews.ts. In
 * development it shows labelled placeholder slots, so the layout can be
 * reviewed before the real reviews arrive.
 */
export function ReviewsSection({ data }: { data: GoogleReviews }) {
  const hasRating = typeof data.rating === "number" && typeof data.count === "number";
  if (!hasRating && data.reviews.length === 0) {
    return process.env.NODE_ENV === "production" ? null : <ReviewsPlaceholder />;
  }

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

/** Development-only stand-in. Never shown on the live site. */
function ReviewsPlaceholder() {
  return (
    <section aria-label="Reviews placeholder" className="border-y border-dashed border-accent/40 bg-band">
      <div className="container-site flex flex-col gap-8 py-section">
        <p className="label text-accent">Reviews · placeholder, hidden in production</p>
        <div className="grid gap-5 md:grid-cols-3">
          {["[GOOGLE RATING + REVIEW COUNT — from Google Business Profile]", "[REAL REVIEW — pull from Google Business Profile]", "[REAL REVIEW — pull from Google Business Profile]"].map(
            (text, i) => (
              <div key={i} className={`${cardClass} border-dashed font-mono text-sm text-muted`}>
                {text}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
