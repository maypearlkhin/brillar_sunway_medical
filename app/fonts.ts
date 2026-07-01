import { Cormorant_Garamond, Montserrat, Poppins } from "next/font/google";

/** Serif heading font — matches Sunway technology section reference. */
export const technologySerifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-technology-serif",
  display: "swap",
});

/** Geometric sans-serif for labels and buttons. */
export const technologySansFont = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-technology-sans",
  display: "swap",
});

/** Geometric sans-serif for paragraph body text (Poppins). */
export const technologyBodyFont = Poppins({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-technology-body",
  display: "swap",
});
