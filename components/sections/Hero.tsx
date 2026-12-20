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
    <section className="pt-10 pb-12 md:pt-14 md:pb-16 lg:pt-16 lg:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] lg:items-end gap-10 lg:gap-14">
        {/* Main Editorial Column */}
        <div className="max-w-3xl">
          {/* Restrained Metadata Eyebrow */}
          <div className="mb-6 flex items-center flex-wrap gap-x-3 gap-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              {personal.role}
            </span>
            <span className="text-zinc-700" aria-hidden="true">·</span>
            <LocalTime />
          </div>

          {/* Editorial Display Headline */}
          <h1 className="text-[40px] sm:text-6xl lg:text-[68px] font-normal leading-[1.04] tracking-[-0.025em] text-zinc-100">
            Building software with{" "}
            <span className="font-instrument italic font-normal text-zinc-300">
              calm precision
            </span>{" "}
            and architectural depth.
          </h1>

          {/* Bio Narrative */}
          <p className="mt-6 max-w-[54ch] text-[15px] sm:text-[17px] font-light leading-[1.7] text-zinc-400">
            {personal.bioShort}
          </p>

          {/* Quiet GitHub Telemetry Bar */}
          <div className="mt-7">
            <LatestPush />
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={() => playClickSound()}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4.5 py-2.5 text-xs font-medium tracking-wide text-zinc-950 transition-colors duration-200 hover:bg-white"
            >
              <span>Selected Work</span>
              <span className="font-mono text-xs">↓</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              aria-label={emailCopied ? "Email copied to clipboard" : `Copy email ${personal.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.11] bg-[#0c0e13] px-4 py-2.5 text-xs font-mono text-zinc-300 transition-colors duration-200 hover:border-white/[0.22] hover:text-white cursor-pointer"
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
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-mono text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <span>Resume</span>
              <span className="text-[11px] text-zinc-500">↗</span>
            </a>
          </div>

          {/* Quiet Social Links */}
          <div className="mt-7 flex items-center gap-5 text-xs font-mono text-zinc-500">
            {HERO_SOCIAL_LINKS.map((link) => (
              <a
                key={link.platform}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="transition-colors hover:text-zinc-200 underline underline-offset-4 decoration-white/10 hover:decoration-white/30"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>

        {/* Clean Matte Portrait Frame */}
        <div className="self-start lg:self-end">
          <div className="group relative h-64 w-52 sm:h-72 sm:w-60 overflow-hidden rounded-xl border border-white/[0.09] bg-[#0c0e13]">
            <Image
              src="/assets/avatar.webp"
              alt={`${personal.name} — ${personal.role}`}
              width={240}
              height={288}
              priority
              className="h-full w-full object-cover object-center grayscale-[0.7] contrast-[1.04] brightness-[0.92] transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.05] rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
