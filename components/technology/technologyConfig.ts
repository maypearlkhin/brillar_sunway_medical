export type TechnologySlide = {
  id: string;
  title: string;
  description: string;
  learnMoreHref: string;
};

export const technologySlides: TechnologySlide[] = [
  {
    id: "cancer-treatment",
    title: "Cancer Treatment Technology",
    description:
      "Every type of cancer is different, and a one-size-fits-all treatment approach simply isn't enough. At our hospital, we're equipped with the latest state-of-the-art technology for personalised and effective cancer treatment, with the ultimate goal of ensuring the best possible outcomes for our patients.",
    learnMoreHref: "/technology/cancer-treatment",
  },
  {
    id: "robotic-surgery",
    title: "Robotic Surgery Technology",
    description:
      "Our hospital is home to some of the latest, state-of-the-art robotic surgical systems. This makes it possible for our team of highly experienced surgeons to perform complex surgeries with higher precision, while ensuring greater benefits for the patient that includes lesser pain and faster recovery post-surgery.",
    learnMoreHref: "/technology/robotic-surgery",
  },
];

export const technologyStyles = {
  gold: "#B59A6D",
  goldLight: "#D4C4A8",
  goldTriangle: "#C9A86C",
  teal: "#76D1D1",
  tealDark: "#65C4C4",
  paragraph: "#8E8E8E",
  label: "#333333",
  fontSerif: "var(--font-technology-serif), Georgia, serif",
  fontSans: "var(--font-technology-sans), sans-serif",
  fontBody: "var(--font-technology-body), Poppins, Montserrat, sans-serif",
} as const;
