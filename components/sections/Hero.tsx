"use client";

import { playClickSound } from "../ui/sound";
import LatestPush from "../ui/LatestPush";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const Hero = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section className="pb-8 pt-12 sm:pb-12 sm:pt-16 lg:pb-16 lg:pt-20">
      <div className="max-w-3xl">
        <p className="eyebrow mb-5">{personal.role} · {personal.city}, {personal.country}</p>

        <h1 className="max-w-3xl text-[clamp(2.75rem,7vw,5.75rem)] font-normal leading-[0.98] tracking-[-0.055em] text-[var(--ink)]">
          I build for <span className="font-instrument italic text-[var(--terracotta)]">quiet focus.</span>
        </h1>

        <p className="mt-5 max-w-2xl text-[15px] leading-[1.8] text-[var(--ink-soft)] sm:text-base">
          I&apos;m Manas, a developer in Jaipur. I make useful web software, from a Firefox extension that clears the YouTube feed to an interactive desktop that runs in your browser.
        </p>

        <div className="mt-6 border-l border-[var(--sage)] pl-4">
          <LatestPush />
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href="#projects"
            onClick={() => playClickSound()}
            className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-[var(--terracotta)] px-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#fffaf4] transition-colors duration-200 hover:bg-[var(--terracotta-dark)]"
          >
            <span>Selected work</span>
            <span className="text-base leading-none transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
          </a>

          <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" onClick={() => playClickSound()} className="site-link text-sm">
            Résumé <span aria-hidden="true">↗</span>
          </a>

          <a href={`mailto:${personal.email}`} onClick={() => playClickSound()} className="site-link text-sm">
            Email <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
