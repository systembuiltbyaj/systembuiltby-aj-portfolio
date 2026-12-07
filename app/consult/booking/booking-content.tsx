"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SiteFrame } from "@/app/v3/site-frame";
import { loadGhlEmbed } from "../ghl-embed";

/**
 * The calendar on its own (/consult/booking): linked by the chat assistant and
 * /packages for people ready to pick a time. Same site frame as /consult; the
 * GHL booking widget is unchanged.
 */
export function BookingContent() {
  useEffect(loadGhlEmbed, []);

  return (
    <SiteFrame>
      <div className="mx-auto max-w-[900px]">
        <Link
          href="/consult"
          className="inline-flex items-center gap-1 rounded text-[14px] font-semibold text-black/55 transition-colors hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold dark:text-white/55 dark:hover:text-white"
        >
          &larr; Back to Book a call
        </Link>
        <h1 className="mt-6 text-[clamp(2.4rem,5vw,4rem)] font-black leading-[0.98] tracking-[-0.045em] text-[#14101f] dark:text-white">
          Pick A <span className="underline decoration-gold decoration-[6px] underline-offset-[10px] dark:text-gold dark:no-underline">Time.</span>
        </h1>
        <p className="mt-5 max-w-[60ch] text-[clamp(1rem,1.2vw,1.1rem)] leading-[1.6] text-black/65 dark:text-white/70">
          Pick a time for your free discovery call. We&apos;ll walk you through exactly how automation handles your leads, instant follow-up, missed call text-back, review requests, and your real-time dashboard.
        </p>
        {/* Dark in both themes: the GHL calendar is styled for a dark page. */}
        <div className="mt-9 overflow-hidden rounded-3xl border border-white/10 bg-[#110d1d]">
          <iframe
            src="https://connect.ajautomate.co/widget/booking/Ib9dKL70xmR265fkYXWL"
            scrolling="no"
            className="min-h-[1850px] w-full border-0 sm:min-h-[1450px]"
            id="Ib9dKL70xmR265fkYXWL_1774708976909"
            title="Book a Call"
          />
        </div>
        <p className="mt-5 text-center text-[13px] uppercase tracking-[0.18em] text-black/45 dark:text-white/45">
          100% Free &middot; No credit card required &middot; No obligations
        </p>
      </div>
    </SiteFrame>
  );
}
