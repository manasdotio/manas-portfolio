"use client";

import { useState } from "react";
import Image from "next/image";
import LatestPush from "../ui/LatestPush";
import LocalTime from "../ui/LocalTime";
import { playClickSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const HERO_SOCIAL_LINKS = PORTFOLIO_DATA.socialLinks.filter(
  (s) => s.platform === "GitHub" || s.platform === "LinkedIn" || s.platform === "X"
);

const Hero = () => {
  const [emailCopied, setEmailCopied] = useState(false);
  const { personal } = PORTFOLIO_DATA;

  const copyEmail = () => {
    playClickSound();
    navigator.clipboard.writeText(personal.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2200);
  };

  return (
    <section className="pt-6 pb-4 md:pt-8 md:pb-6 lg:pt-10 lg:pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_216px] lg:items-end gap-8 lg:gap-12">
        {/* Main Editorial Column */}
        <div>
          {/* Restrained Metadata Eyebrow */}
          <div className="mb-4 flex items-center flex-wrap gap-x-3 gap-y-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              {personal.role}
            </span>
            <span className="text-[var(--color-text-ghost)]" aria-hidden="true">·</span>
            <LocalTime />
          </div>

          {/* Editorial Display Headline */}
          <h1 className="max-w-4xl text-[38px] sm:text-5xl lg:text-[58px] font-normal leading-[1.06] tracking-[-0.025em] text-[var(--color-text-primary)]">
            Building software with{" "}
            <span className="font-instrument italic font-normal text-[var(--color-text-secondary)]">
              calm precision
            </span>{" "}
            and architectural depth.
          </h1>

          {/* Concise Bio Narrative */}
          <p className="mt-4 max-w-[56ch] text-[15px] sm:text-base font-light leading-[1.65] text-[var(--color-text-secondary)]">
            {personal.bioShort}
          </p>

          {/* Quiet GitHub Telemetry Bar */}
          <div className="mt-5">
            <LatestPush />
          </div>

          {/* Actions & Quiet Social Links */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={() => playClickSound()}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--btn-primary-fg)] transition-colors duration-200 hover:bg-[var(--btn-primary-hover)]"
            >
              <span>Selected Work</span>
              <span className="font-mono text-xs">↓</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              aria-label={emailCopied ? "Email copied to clipboard" : `Copy email ${personal.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--surface-1)] px-3.5 py-2 text-xs font-mono text-[var(--color-text-secondary)] transition-colors duration-200 hover:border-[var(--border-hover)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              <span aria-live="polite">
                {emailCopied ? "Copied to clipboard" : personal.email}
              </span>
            </button>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-mono text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
            >
              <span>Resume</span>
              <span className="text-[11px] text-[var(--color-text-dim)]">↗</span>
            </a>

            <span className="hidden sm:inline-block h-4 w-px bg-[var(--border-subtle)] mx-1" aria-hidden="true" />

            <div className="flex items-center gap-4 text-xs font-mono text-[var(--color-text-muted)] basis-full sm:basis-auto">
              {HERO_SOCIAL_LINKS.map((link) => (
                <a
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound()}
                  className="transition-colors hover:text-[var(--color-text-primary)] underline underline-offset-4 decoration-[var(--border-default)] hover:decoration-[var(--border-hover)]"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Matte Portrait Frame */}
        <div className="self-start lg:self-end">
          <div className="group relative h-56 w-48 sm:h-64 sm:w-[216px] overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--surface-stage)]">
            <Image
              src="/assets/avatar.webp"
              alt={`${personal.name} — ${personal.role}`}
              width={216}
              height={256}
              priority
              className="h-full w-full object-cover object-center grayscale-[0.65] contrast-[1.04] brightness-[0.94] transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
