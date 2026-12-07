"use client";

import { useEffect } from "react";
import { SiteFrame } from "@/app/v3/site-frame";
import { loadGhlEmbed } from "./ghl-embed";

// GHL "AJ | Discovery Call Booking" form. Submitting it redirects to the calendar
// (configured in GHL), so the call is booked with the answers already on the contact.
const FORM_ID = "rkTBTF1jrx6qCMuKuv9D";

const WHATSAPP = "https://wa.me/639100809837?text=Hi%20AJ%2C%20I%27m%20interested%20in%20your%20automation%20services.";

const PROMISES = [
  {
    emoji: "📊",
    title: "Revenue Audit",
    description: "We’ll look at your current systems, traffic, and conversion flow to find exactly where money is slipping through.",
  },
  {
    emoji: "🗺️",
    title: "Action Plan",
    description: "You’ll walk away with a clear, prioritized roadmap — whether you work with us or not.",
  },
  {
    emoji: "🔐",
    title: "No Pressure",
    description: "No hard sell. No pitch deck. Just an honest conversation about what’s working and what’s not.",
  },
];

/**
 * Book a call (/consult), laid out as AJ's option A: the pitch on the left, the
 * GHL discovery form on the right where it is visible on arrival. The form is step
 * one of two; GHL opens the calendar when it is submitted. The call is 30 minutes:
 * that is what the GHL calendar books (this page used to say 15).
 */
export function ConsultContent() {
  useEffect(loadGhlEmbed, []);

  return (
    <SiteFrame>
      <div className="mx-auto grid max-w-[1340px] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-start lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-black/12 px-4 py-1.5 text-[13px] font-semibold text-black/70 dark:border-white/15 dark:text-white/75">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
            Free &middot; No commitment &middot; No pitch
          </span>
          <h1 className="mt-6 text-[clamp(2.3rem,3.7vw,3.7rem)] font-black leading-[0.98] tracking-[-0.045em] text-[#14101f] dark:text-white">
            Ready To Stop Leaving
            <br />
            <span className="underline decoration-gold decoration-[6px] underline-offset-[10px] dark:text-gold dark:no-underline">Money On The Table?</span>
          </h1>
          <p className="mt-6 max-w-[48ch] text-[clamp(1rem,1.25vw,1.15rem)] leading-[1.6] text-black/65 dark:text-white/70">
            Book a free 30-minute strategy call. I&apos;ll audit your current setup and show you exactly where revenue is leaking.
          </p>

          <ul className="mt-9 grid gap-5">
            {PROMISES.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/20 text-[20px]">
                  {p.emoji}
                </span>
                <span>
                  <span className="block text-[16px] font-extrabold text-[#14101f] dark:text-white">{p.title}</span>
                  <span className="mt-1 block max-w-[46ch] text-[14.5px] leading-[1.55] text-black/60 dark:text-white/60">{p.description}</span>
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-9 text-[15px] text-black/60 dark:text-white/60">
            Rather chat first?{" "}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded font-bold text-[#14101f] underline decoration-gold decoration-2 underline-offset-4 hover:decoration-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold dark:text-white"
            >
              Message on WhatsApp &rarr;
            </a>
          </p>
        </div>

        {/* Sticky on desktop so the form stays in reach while the pitch is read. The card is
            dark in both themes: the GHL form is styled for a dark page (white labels,
            see-through fields) and would vanish on a light card. */}
        <section aria-labelledby="book-form-title" className="lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#110d1d] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)]">
            <h2 id="book-form-title" className="border-b border-white/[0.08] px-6 py-4 text-[15px] font-extrabold text-white">
              Step 01 <span className="text-gold">of 02</span>{" · "}Tell me about your business
            </h2>
            {/* The GHL form, unchanged. min-height holds its space until form_embed.js measures it. */}
            <iframe
              src={`https://connect.ajautomate.co/widget/form/${FORM_ID}`}
              id={`inline-${FORM_ID}`}
              title="AJ | Discovery Call Booking"
              className="block min-h-[1246px] w-full border-0"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="AJ | Discovery Call Booking"
              data-height="1246"
              data-layout-iframe-id={`inline-${FORM_ID}`}
              data-form-id={FORM_ID}
            />
          </div>
          <p className="mt-4 text-center text-[13px] text-black/55 dark:text-white/55">Step 02: your calendar opens as soon as you submit.</p>
        </section>
      </div>
    </SiteFrame>
  );
}
