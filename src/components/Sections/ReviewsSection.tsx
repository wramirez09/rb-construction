import { Icon } from "@/components/UI/Icon";
import { SectionIntro } from "@/components/UI/SectionIntro";
import { placeholderReviews, type GoogleReviews } from "@/data/reviews";

const cardClass = "rounded-[18px] border border-white/[0.08] bg-card p-8";

/**
 * "What customers say". Shows the real Google reviews from
 * src/data/reviews.ts; until there are any, it shows the "Doe" placeholder
 * reviews, with no Google rating or attribution.
 */
export function ReviewsSection({ data }: { data: GoogleReviews }) {
  const hasRating =
    typeof data.rating === "number" && typeof data.count === "number";
  const isPlaceholder = !hasRating && data.reviews.length === 0;
  const reviews = isPlaceholder ? placeholderReviews : data.reviews;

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
          aside={isPlaceholder ? undefined : "From 1 Stop customers on Google."}
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-5">
          {hasRating && (
            <div className={`${cardClass} flex flex-col gap-4`}>
              <span className="text-sm font-semibold leading-[1.4] text-muted">
                Google rating
              </span>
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
          {reviews.map((review, index) => (
            <figure
              key={index}
              className={`${cardClass} m-0 flex flex-col justify-between gap-6`}
            >
              <div className="flex flex-col gap-4">
                {review.stars ? <Stars value={review.stars} /> : null}
                <blockquote className="m-0 text-[17px] leading-[1.6] text-ink">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="flex flex-col gap-1">
                <span className="text-[15px] font-semibold leading-[1.4] text-ink">
                  {review.author}
                </span>
                {!isPlaceholder && (
                  <span className="text-sm leading-[1.4] text-muted">
                    {review.town
                      ? `${review.town} · Google review`
                      : "Google review"}
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Drawn star rating (visual only; no structured data). */
function Stars({ value }: { value: number }) {
  const filled = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <span
      role="img"
      aria-label={`${filled} out of 5 stars`}
      className="flex gap-1"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          className={i < filled ? "text-brand" : "text-white/20"}
          fill="currentColor"
        >
          <path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}
