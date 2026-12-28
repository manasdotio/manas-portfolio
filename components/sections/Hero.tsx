"use client";

import Image from "next/image";
import { useState } from "react";
import LocalTime from "../ui/LocalTime";
import { playClickSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

export default function Hero() {
  const { personal, socialLinks } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [first, last] = personal.name.split(" ");

  async function copyEmail() {
    playClickSound();
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:" + personal.email;
    }
  }

  return (
    <section className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-5 pt-12 md:pt-20 md:pb-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {personal.availableForWork && (
          <a href="#contact" className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] hover:underline">
            <span className="size-2 rounded-full bg-[var(--color-status-live)]" />
            Available for work
          </a>
        )}
        <LocalTime />
      </div>
      <Image
        src="/assets/avatar.webp"
        alt=""
        width={240}
        height={240}
        priority
        className="size-17 rounded-full object-cover md:row-span-4 md:size-[20vw] md:max-w-60 md:max-h-60"
      />
      <h1 className="col-span-full text-[clamp(2.7rem,13vw,6.75rem)] leading-none tracking-[-0.065em] md:col-span-1 md:text-[min(8.6vw,6.75rem)]">
        {first} <span className="font-instrument italic tracking-[-0.025em]">{last}</span><span className="text-[var(--color-accent-strong)]">.</span>
      </h1>
      <p className="col-span-full max-w-[49ch] text-base leading-relaxed text-[var(--color-text-secondary)] md:col-span-1 md:text-lg">
        Full-stack developer based in {personal.city}, {personal.country}. I build browser extensions, web apps, and the APIs behind them.
      </p>
      <div className="col-span-full mt-3 flex flex-wrap items-center gap-5 text-sm md:col-span-1">
        <a href="#projects" className="rounded-full bg-[var(--btn-primary-bg)] px-5 py-3 font-medium text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]">
          View work &nbsp; &darr;
        </a>
        <button type="button" onClick={copyEmail} aria-label={"Copy " + personal.email} className="flex cursor-pointer items-center gap-2 hover:underline">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="8" y="8" width="13" height="13" rx="3" />
            <path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
          </svg>
          <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
        </button>
        <div className="flex flex-wrap gap-4 text-[var(--color-text-secondary)]">
          <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Resume &#8599;</a>
          {socialLinks.filter(({ platform }) => ["GitHub", "LinkedIn", "X"].includes(platform)).map(({ platform, href }) => (
            <a key={platform} href={href} target="_blank" rel="noopener noreferrer" className="hover:underline">{platform}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
