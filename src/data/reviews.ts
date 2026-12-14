/**
 * Google reviews shown in the "What customers say" section on the home and
 * service pages.
 *
 * Only paste real reviews from the business's Google profile, with the
 * reviewer's first name and last initial. The section is hidden while there
 * is no rating and no review; the rating card is hidden until both `rating`
 * and `count` are set; the "Read reviews on Google" link is hidden until
 * `url` is set.
 */
export type Review = {
  quote: string;
  /** For example "Maria G." */
  author: string;
  /** Optional town, shown as "<town> · Google review". */
  town?: string;
  /** Optional star rating (1-5), drawn as stars on the card. */
  stars?: number;
};

export type GoogleReviews = {
  /** Average star rating, for example 4.9. */
  rating?: number;
  /** Total number of Google reviews. */
  count?: number;
  /** Link to the reviews on the Google Business Profile. */
  url?: string;
  reviews: Review[];
};

export const googleReviews: GoogleReviews = {
  reviews: [],
};

/**
 * PLACEHOLDER reviews, shown while `googleReviews` is empty so the section
 * can be seen in the layout. The "Doe" names mark them as placeholders on
 * purpose. Their stars are drawn only: no towns, dates, Google attribution
 * or rating structured data, so search engines never read them as reviews. Replace by adding real reviews to
 * `googleReviews` above, which hides these automatically.
 */
export const placeholderReviews: Review[] = [
  {
    quote:
      "One call covered the drywall, the paint and a new light fixture. The quote came before any work started, and the job finished when they said it would.",
    author: "John Doe",
    stars: 5,
  },
  {
    quote:
      "They walked the whole bathroom with us, explained each part of the price, and kept the site clean every day.",
    author: "Jane Doe",
    stars: 5,
  },
  {
    quote:
      "Our building is on a maintenance plan now. Small problems get caught on the seasonal checks instead of turning into emergencies.",
    author: "John Doe",
    stars: 4,
  },
];
