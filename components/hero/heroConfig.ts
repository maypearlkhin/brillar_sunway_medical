export type HeroSlide = {
  id: string;
  src: string;
  alt: string;
  /** Shifts the visible crop when reusing the same wide banner across slides. */
  objectPosition?: string;
};

export type QuickAction = {
  id: string;
  label: string;
  href: string;
  icon: "doctor" | "appointment" | "packages";
};

/** Carousel slides — replace `src` with additional hero images when available. */
export const heroSlides: HeroSlide[] = [
  {
    id: "slide-1",
    src: "/images/hero-banner.png",
    alt: "Sunway Medical Centre campus at sunset",
    objectPosition: "center center",
  },
  {
    id: "slide-2",
    src: "/images/hero-banner.png",
    alt: "Sunway Medical Centre city skyline view",
    objectPosition: "15% center",
  },
  {
    id: "slide-3",
    src: "/images/hero-banner.png",
    alt: "Sunway Medical Centre aerial overview",
    objectPosition: "30% center",
  },
  {
    id: "slide-4",
    src: "/images/hero-banner.png",
    alt: "Sunway Medical Centre evening view",
    objectPosition: "45% center",
  },
  {
    id: "slide-5",
    src: "/images/hero-banner.png",
    alt: "Sunway Medical Centre panoramic view",
    objectPosition: "55% center",
  },
  {
    id: "slide-6",
    src: "/images/hero-banner.png",
    alt: "Sunway Medical Centre twilight view",
    objectPosition: "65% center",
  },
  {
    id: "slide-7",
    src: "/images/hero-banner.png",
    alt: "Sunway Medical Centre campus overview",
    objectPosition: "75% center",
  },
  {
    id: "slide-8",
    src: "/images/hero-banner.png",
    alt: "Sunway Medical Centre skyline at dusk",
    objectPosition: "85% center",
  },
  {
    id: "slide-9",
    src: "/images/hero-banner.png",
    alt: "Sunway Medical Centre wide aerial view",
    objectPosition: "95% center",
  },
];

export const quickActions: QuickAction[] = [
  { id: "find-doctor", label: "Find A Doctor", href: "/find-a-doctor", icon: "doctor" },
  { id: "appointment", label: "Make an Appointment", href: "/appointment", icon: "appointment" },
  { id: "packages", label: "Health Packages", href: "/health-packages", icon: "packages" },
];

export const heroStyles = {
  accentTeal: "#66C2C2",
  accentTealDark: "#59B5B5",
  cardShadow: "0 -4px 24px rgba(0, 0, 0, 0.12)",
} as const;
