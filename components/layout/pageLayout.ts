/** Shared horizontal layout values so sections align with the hero image column. */
export const pageLayout = {
  containerPx: { xs: 2, sm: 2.5, md: 3.5, lg: 4 },
  heroGutterWidth: { xs: 20, sm: 24, md: 28 },
  heroGutterGap: { xs: 1.25, sm: 1.5, md: 2, lg: 2.5 },
} as const;

/** Hero image min-heights — technology section targets ~2/3 of these. */
export const heroHeights = {
  xs: 260,
  sm: 320,
  md: 380,
  lg: 420,
} as const;

export const technologyHeights = {
  xs: Math.round(heroHeights.xs * (2 / 3)),
  sm: Math.round(heroHeights.sm * (2 / 3)),
  md: Math.round(heroHeights.md * (2 / 3)),
  lg: Math.round(heroHeights.lg * (2 / 3)),
} as const;
