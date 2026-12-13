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
