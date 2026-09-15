"use client";

import { useState } from "react";
import Image from "next/image";
import LatestPush from "../ui/LatestPush";
import LocalTime from "../ui/LocalTime";
import { playClickSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import { SOCIAL_LINKS } from "../data/links";

const HERO_SOCIAL_LINKS = SOCIAL_LINKS.filter(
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
    <section className="pt-8 pb-14 md:pt-12 md:pb-18 lg:pt-16 lg:pb-20">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 lg:gap-14">

        {/* Left / Main Editorial Column */}
        <div className="max-w-3xl">
          {/* Top meta row with Live Time */}
          <div className="mb-5 flex items-center flex-wrap gap-3">
            <span className="inline-block h-px w-6 bg-zinc-600" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
              {personal.role}
            </span>
            <span className="text-zinc-600">·</span>
            <LocalTime />
          </div>

          {/* Grand Headline with Instrument Serif */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-normal leading-[1.06] tracking-tight text-white">
            Building software with{" "}
            <span className="font-instrument italic font-normal text-zinc-300">
              calm precision
            </span>{" "}
            and architectural depth.
          </h1>

          {/* Refined Bio narrative */}
          <p className="mt-6 max-w-xl text-base sm:text-lg font-light leading-relaxed text-zinc-400">
            {personal.bioShort}
          </p>

          {/* Live GitHub Telemetry Sparkline */}
          <div className="mt-7">
            <LatestPush />
          </div>

          {/* Editorial Actions & Direct Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              onClick={() => playClickSound()}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium tracking-wide text-black transition-all duration-300 hover:bg-zinc-200 hover:scale-[1.02]"
            >
              <span>Explore Work</span>
              <span className="font-mono text-xs">↓</span>
            </a>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 py-2.5 text-xs font-mono text-zinc-300 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.06] hover:text-white cursor-pointer"
            >
              {emailCopied ? (
                <>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <svg className="h-3.5 w-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>{personal.email}</span>
                </>
              )}
            </button>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 transition-colors hover:text-white px-2 py-2"
            >
              <span>Resume</span>
              <span className="text-[11px] text-zinc-500">↗</span>
            </a>
          </div>

          {/* Quiet Social Links */}
          <div className="mt-6 flex items-center gap-4 text-xs font-mono text-zinc-500">
            {HERO_SOCIAL_LINKS.map((link) => (
              <a
                key={link.platform}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="transition-colors hover:text-zinc-300 underline underline-offset-4 decoration-white/10 hover:decoration-white/30"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>

        {/* Right Editorial Portrait */}
        <div className="w-full sm:w-auto self-start lg:self-end shrink-0">
          <div className="relative group">
            <div className="relative h-72 w-60 sm:h-88 sm:w-68 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0e15] shadow-2xl shadow-black/80">
              <Image
                src="/assets/avatar.webp"
                alt={`${personal.name} — ${personal.role}`}
                width={300}
                height={380}
                priority
                className="h-full w-full object-cover object-center grayscale contrast-[1.05] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>{personal.name}</span>
                <span className="text-zinc-500">Jaipur, IN</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
