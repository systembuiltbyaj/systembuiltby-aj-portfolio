import Image from "next/image";
import Link from "next/link";
import { socials } from "@/app/v2/v2-sections";
import { sheetClass } from "./sheet";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

const TAGLINE = "AI Automation & Business Systems Engineer. GoHighLevel, n8n, AI and custom apps.";

const COLUMNS = [
  {
    label: "Pages",
    links: [
      { href: "/live-system", label: "Live System" },
      { href: "/real-result", label: "Real Results" },
      { href: "/about", label: "About Me" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    label: "More",
    links: [
      { href: "/services", label: "Services" },
      { href: "/credentials", label: "Credentials" },
      { href: "/ai-stack", label: "AI Stack" },
      { href: "/consult", label: "Book a call" },
    ],
  },
];

const LINK = `rounded text-[15px] text-black/65 transition-colors hover:text-black dark:text-white/70 dark:hover:text-white ${FOCUS}`;

/**
 * The home's footer: the AJ mark, one line on what he does and his profiles on
 * the left; the site's pages and the About sub-pages in two columns; the
 * copyright under a hairline. Column labels are ink in light mode, where the
 * accent yellow would be unreadable as text.
 */
export function SiteFooter() {
  return (
    <footer data-site-footer data-sheet="lifted" className={`${sheetClass("lifted")} px-5 pb-10 pt-16 sm:px-8 lg:px-9 lg:pt-20`}>
      <div className="mx-auto max-w-[1340px]">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Link href="/" aria-label="System Built by AJ, home" className={`inline-block rounded-full ${FOCUS}`}>
              <span className="relative block h-12 w-12">
                <Image src="/aj-mark-dark.webp" alt="" fill sizes="48px" className="object-contain brightness-0 dark:brightness-100" />
              </span>
            </Link>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.6] text-black/65 dark:text-white/70">{TAGLINE}</p>
            <ul className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black/70 transition-colors hover:border-black hover:text-black dark:border-white/15 dark:text-white/75 dark:hover:border-(--home-accent) dark:hover:text-(--home-accent) ${FOCUS}`}
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.label} aria-label={col.label}>
              <p className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#14101f] dark:text-(--home-accent)">{col.label}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={LINK}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
          {/* The page is prerendered, so near New Year the built year and the visitor's can differ; that is not an error. */}
          <p suppressHydrationWarning className="text-[13px] text-black/50 dark:text-white/45">
            © {new Date().getFullYear()} System Built by AJ
          </p>
        </div>
      </div>
    </footer>
  );
}
