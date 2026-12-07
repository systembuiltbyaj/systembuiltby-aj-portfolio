"use client";

import { useState } from "react";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--home-accent)";

/**
 * The footer's newsletter sign-up. Posts to /api/subscribe, which validates the
 * address and hands it to GoHighLevel. `hp_note` is a honeypot (a name no browser
 * autofill targets, so a real visitor never fills it by accident): people never
 * see it, bots fill it, and the server quietly drops those.
 */
export function SubscribeForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sending = status.kind === "sending";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = new FormData(e.currentTarget);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), trap: form.get("hp_note") }),
      });
      if (res.ok) {
        setStatus({ kind: "done" });
        return;
      }
      const data: { error?: string } = await res.json().catch(() => ({}));
      setStatus({ kind: "error", message: data.error ?? "Something went wrong. Please try again." });
    } catch {
      setStatus({ kind: "error", message: "Couldn't reach the server. Please try again." });
    }
  }

  if (status.kind === "done") {
    return (
      <p role="status" className="mt-7 rounded-2xl border border-(--home-accent)/50 px-5 py-4 text-[15px] font-semibold text-white">
        You&apos;re in. Watch your inbox.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="mt-7">
      <label htmlFor="footer-email" className="sr-only">
        Email address
      </label>
      <div className="relative">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-white/80">
          <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
        </svg>
        <input
          id="footer-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Enter your email"
          disabled={sending}
          className={`h-[3.6rem] w-full rounded-full border border-white/25 bg-black/40 pl-14 pr-5 text-[15px] text-white placeholder:text-white/55 ${FOCUS}`}
        />
      </div>
      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <input type="text" name="hp_note" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
      <button
        type="submit"
        disabled={sending}
        className={`mt-3 inline-flex h-[3.6rem] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f4b11a] to-[#ffc93c] text-[17px] font-extrabold text-[#14101f] shadow-[0_14px_36px_-14px_rgb(var(--home-accent-rgb)/0.9)] transition-[filter,transform] hover:brightness-105 disabled:cursor-wait disabled:opacity-70 ${FOCUS}`}
      >
        {sending ? "Sending…" : "Subscribe"}
        {!sending && (
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        )}
      </button>
      <p role={status.kind === "error" ? "alert" : undefined} className={`mt-3 text-[13px] ${status.kind === "error" ? "text-[#ffb4a8]" : "text-white/55"}`}>
        {status.kind === "error" ? status.message : "No spam. Unsubscribe anytime."}
      </p>
    </form>
  );
}
