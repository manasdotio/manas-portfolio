"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CommandMenu from "../ui/CommandMenu";
import { playClickSound, playToggleSound, isSoundEnabled, setSoundEnabled } from "../ui/sound";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Capabilities", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [soundState, setSoundState] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setSoundState(isSoundEnabled());
    const handleSoundChange = () => setSoundState(isSoundEnabled());
    window.addEventListener("portfolio_sound_change", handleSoundChange);
    return () => window.removeEventListener("portfolio_sound_change", handleSoundChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const next = !soundState;
    setSoundEnabled(next);
    setSoundState(next);
    playToggleSound(next);
  };

  return (
    <header className="sticky top-5 z-50 w-full transition-all duration-300">
      <nav
        className={`mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-2.5 rounded-full transition-all duration-300 ${
          scrolled
            ? "bg-[#050505]/80 backdrop-blur-xl border border-white/[0.08] shadow-2xl shadow-black/60"
            : "bg-[#050505]/40 backdrop-blur-md border border-white/[0.05]"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => playClickSound()}
          className="group flex items-baseline gap-0.5"
        >
          <span className="text-base font-semibold tracking-tight text-white transition-colors group-hover:text-zinc-300">
            Manas
          </span>
          <span className="font-instrument text-xl font-normal italic leading-none text-zinc-400 transition-colors group-hover:text-white">
            .
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => playClickSound()}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-normal text-zinc-400 transition-all duration-200 hover:text-white hover:bg-white/[0.05]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Utility: Search, Sound, Available */}
        <div className="flex items-center gap-2">
          <CommandMenu />

          {/* Sound Toggle */}
          <button
            onClick={handleSoundToggle}
            title={soundState ? "Mute sound" : "Enable tactile sound"}
            className={`hidden sm:inline-flex items-center justify-center rounded-full p-2 transition-all duration-200 cursor-pointer ${
              soundState
                ? "bg-white/10 text-white"
                : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.05]"
            }`}
          >
            {soundState ? (
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            ) : (
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            )}
          </button>

          {/* Available for work pill */}
          <a
            href="#contact"
            onClick={() => playClickSound()}
            className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="hidden sm:inline text-[12px] tracking-tight">Available</span>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
