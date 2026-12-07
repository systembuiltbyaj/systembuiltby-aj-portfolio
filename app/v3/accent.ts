/**
 * The site's accent: the yellow AJ picked for the rebrand (a touch warmer than the
 * old brand gold). Set as CSS variables on each page root (the home and every
 * SitePage) so the top bar, footer and sections read one value; the `-rgb`
 * form is for gradients and shadows that need their own alpha. Tailwind's
 * `gold` token holds the same value for the v2 sections.
 */
export const HOME_ACCENT = { "--home-accent": "#f4b11a", "--home-accent-rgb": "244 177 26" } as React.CSSProperties;
