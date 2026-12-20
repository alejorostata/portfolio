import { Figtree, Newsreader } from "next/font/google";

/** Headings. The optical size axis gives the large sizes their fine strokes. */
export const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

/** Everything else */
export const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});
