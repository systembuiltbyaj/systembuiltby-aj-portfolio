import { Fragment } from "react";

/**
 * The accent word in a page title: gold on the dark theme. Gold text can't be
 * read on the light theme, so there it is ink on a gold underline block.
 */
export function Gold({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[#14101f] [box-shadow:inset_0_-0.26em_0_var(--home-accent)] dark:text-(--home-accent) dark:[box-shadow:none]">
      {children}
    </span>
  );
}

/**
 * A site page's header, as AJ's mockups draw it: the eyebrow with its short gold
 * rule, a title of one or two lines (the last one the accent), and one intro line.
 * Pass `<Gold>` inside a line instead when only one word carries the accent.
 */
export function PageHeader({
  eyebrow,
  lines,
  intro,
  upper = false,
  accentSecondLine = true,
}: {
  eyebrow: string;
  lines: [React.ReactNode] | [React.ReactNode, React.ReactNode];
  intro?: React.ReactNode;
  upper?: boolean;
  accentSecondLine?: boolean;
}) {
  return (
    <header>
      <p className="flex items-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#14101f] dark:text-(--home-accent) lg:text-[13px]">
        {eyebrow}
        <span aria-hidden="true" className="h-[2px] w-10 rounded-full bg-(--home-accent) lg:w-14" />
      </p>
      <h1
        className={`mt-3 font-black leading-[1.02] tracking-[-0.03em] text-[#14101f] dark:text-white ${
          upper ? "text-[clamp(2.2rem,4.4vw,3.9rem)] uppercase" : "text-[clamp(2.4rem,4.8vw,4.3rem)]"
        }`}
      >
        {lines.map((line, i) => (
          <Fragment key={i}>
            {/* a real space between the lines, so the title reads as words in the page text */}
            {i > 0 && " "}
            <span className="block">{accentSecondLine && i === 1 ? <Gold>{line}</Gold> : line}</span>
          </Fragment>
        ))}
      </h1>
      {intro && <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-black/70 dark:text-white/80 lg:text-[17px]">{intro}</p>}
    </header>
  );
}
