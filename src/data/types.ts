export type FaqItem = { question: string; answer: string };

/** An image file in /public, with its intrinsic size. */
export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};
