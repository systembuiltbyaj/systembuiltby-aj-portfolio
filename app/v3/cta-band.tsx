import Link from "next/link";
import { Gold } from "./page-header";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

/** The calendar mark used on every booking button. */
export function CalendarIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6h16v15H4zM4 10.5h16M8 3v5M16 3v5M8 14.5h.01M12 14.5h.01M16 14.5h.01M8 18h.01M12 18h.01" />
    </svg>
  );
}

/**
 * The page-closing booking band from AJ's mockups: a two-line headline (the second
 * line gold), a divider, a short line, and the gold Book a Call button.
 */
export function CtaBand({ lines, text }: { lines: [string, string]; text: React.ReactNode }) {
  return (
    <section
      aria-label="Book a call"
      data-cta-band
      className="relative mx-auto mt-20 max-w-[1240px] rounded-[28px] border border-(--home-accent)/45 bg-white px-6 py-8 shadow-[0_20px_60px_-30px_rgba(20,16,31,0.35)] dark:border-(--home-accent)/40 dark:bg-[#0d0a14]/90 dark:shadow-[0_0_60px_-18px_rgb(var(--home-accent-rgb)/0.45)] sm:px-10 lg:mt-28 lg:px-16 lg:py-10"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
        <h2 className="text-[clamp(1.6rem,2.7vw,2.35rem)] font-black leading-[1.08] tracking-[-0.03em] text-[#14101f] dark:text-white md:shrink-0">
          {lines[0]}
          <br />
          <Gold>{lines[1]}</Gold>
        </h2>
        <span aria-hidden="true" className="hidden h-16 w-px shrink-0 bg-black/20 dark:bg-white/30 md:block" />
        <p className="text-[15.5px] leading-[1.55] text-black/70 dark:text-white/85 md:flex-1 lg:text-[17px]">{text}</p>
        <Link
          href="/consult"
          className={`inline-flex h-14 w-fit shrink-0 items-center gap-3 rounded-full bg-(--home-accent) px-7 text-[17px] font-extrabold text-[#14101f] shadow-[0_10px_30px_-10px_rgb(var(--home-accent-rgb)/0.8)] transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-105 lg:h-[60px] lg:px-8 lg:text-[18px] ${FOCUS}`}
        >
          <CalendarIcon />
          Book a Call
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
