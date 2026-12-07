export type SwooshVariant = "results" | "about" | "testimonials";

/** One curve of gold light: a wide haze, a blurred glow and a thin bright core. */
function Beam({ d, id, width = 1 }: { d: string; id: string; width?: number }) {
  return (
    <>
      <path d={d} stroke={`url(#${id})`} strokeWidth={26 * width} fill="none" opacity="0.18" filter="url(#sw-haze)" />
      <path d={d} stroke={`url(#${id})`} strokeWidth={7 * width} fill="none" opacity="0.75" filter="url(#sw-glow)" />
      <path d={d} stroke={`url(#${id})`} strokeWidth={1.8 * width} fill="none" vectorEffect="non-scaling-stroke" />
    </>
  );
}

function Defs() {
  return (
    <defs>
      <filter id="sw-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <filter id="sw-haze" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="22" />
      </filter>
      {/* Bright in the middle, fading out at both ends, as the mockups' light streaks do. */}
      <linearGradient id="sw-lr" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#f4b11a" stopOpacity="0" />
        <stop offset="0.35" stopColor="#ffc93a" stopOpacity="1" />
        <stop offset="0.7" stopColor="#f4b11a" stopOpacity="0.9" />
        <stop offset="1" stopColor="#f4b11a" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="sw-rl" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#ffd25a" stopOpacity="1" />
        <stop offset="0.6" stopColor="#f4b11a" stopOpacity="0.7" />
        <stop offset="1" stopColor="#f4b11a" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="sw-tb" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f4b11a" stopOpacity="0" />
        <stop offset="0.45" stopColor="#ffc93a" stopOpacity="1" />
        <stop offset="1" stopColor="#f4b11a" stopOpacity="0.2" />
      </linearGradient>
    </defs>
  );
}

const STRIP = "absolute inset-x-0 h-[420px] w-full lg:h-[560px]";

/**
 * The gold light that sweeps behind AJ's page mockups. Pure decoration, drawn in
 * fixed-height strips pinned to the top and bottom of the page, so a long page
 * never stretches the curves. Fainter on the light theme.
 */
export function GlowSwoosh({ variant }: { variant: SwooshVariant }) {
  const bottom = (
    <svg className={`${STRIP} bottom-0`} viewBox="0 0 1440 560" preserveAspectRatio="none">
      <Defs />
      <Beam id="sw-lr" d="M-40 250 C 220 420, 520 545, 860 552 S 1300 520, 1480 470" />
      <Beam id="sw-rl" d="M1480 120 C 1380 300, 1180 430, 900 500" width={1.1} />
    </svg>
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-45 dark:opacity-100">
      {variant === "about" && (
        <svg className={`${STRIP} top-0`} viewBox="0 0 1440 560" preserveAspectRatio="none">
          <Defs />
          <Beam id="sw-rl" d="M1480 140 C 1400 200, 1330 300, 1250 360" width={1.1} />
        </svg>
      )}
      {variant === "testimonials" && (
        <>
          <svg className={`${STRIP} top-0`} viewBox="0 0 1440 560" preserveAspectRatio="none">
            <Defs />
            <Beam id="sw-rl" d="M1480 150 C 1240 130, 1060 180, 900 290" width={1.15} />
          </svg>
          <svg className="absolute right-0 top-[38%] h-[640px] w-[260px]" viewBox="0 0 260 640" preserveAspectRatio="none">
            <Defs />
            <Beam id="sw-tb" d="M300 0 C 250 220, 230 420, 170 640" />
          </svg>
        </>
      )}
      {bottom}
    </div>
  );
}
