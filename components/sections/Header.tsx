"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CommandMenu from "../ui/CommandMenu";
import { playClickSound, playToggleSound, isSoundEnabled, setSoundEnabled } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Capabilities", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [soundState, setSoundState] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { availableForWork } = PORTFOLIO_DATA.personal;

  useEffect(() => {
    setSoundState(isSoundEnabled());
    const handleSoundChange = () => setSoundState(isSoundEnabled());
    window.addEventListener("portfolio_sound_change", handleSoundChange);
    return () => window.removeEventListener("portfolio_sound_change", handleSoundChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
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
    <header className="sticky top-4 z-50 w-full transition-all duration-300">
      <nav
        aria-label="Primary navigation"
        className={`flex w-full items-center justify-between px-4 sm:px-5 py-2.5 rounded-xl transition-all duration-300 ${
          scrolled
            ? "bg-[#07080b]/85 backdrop-blur-xl border border-white/[0.10] shadow-lg shadow-black/40"
            : "bg-[#07080b]/50 backdrop-blur-md border border-white/[0.06]"
        }`}
      >
        {/* Wordmark */}
        <Link
          href="/"
          onClick={() => playClickSound()}
          className="group flex items-baseline gap-0.5"
        >
          <span className="text-[15px] font-medium tracking-tight text-zinc-100 transition-colors group-hover:text-white">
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
                className="rounded-lg px-3 py-1.5 text-[13px] font-normal text-zinc-400 transition-colors duration-200 hover:text-zinc-100 hover:bg-white/[0.04]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Utility */}
        <div className="flex items-center gap-2">
          <CommandMenu />

          {/* Sound Toggle (desktop) */}
          <button
            type="button"
            onClick={handleSoundToggle}
            aria-label={soundState ? "Mute tactile sound" : "Enable tactile sound"}
            aria-pressed={soundState}
            title={soundState ? "Mute sound" : "Enable tactile sound"}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg p-1.5 transition-colors duration-200 cursor-pointer ${
              soundState
                ? "text-zinc-100 bg-white/[0.06]"
                : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04]"
            }`}
          >
            {soundState ? (
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            ) : (
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            )}
          </button>

          {/* Subtle Availability Status */}
          {availableForWork && (
            <a
              href="#contact"
              onClick={() => playClickSound()}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs text-zinc-300 transition-colors duration-200 hover:border-white/[0.16] hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" />
              <span className="text-[12px] tracking-tight">Available</span>
            </a>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] p-1.5 text-zinc-300 transition-colors hover:border-white/[0.18] hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="mt-2 w-full rounded-xl border border-white/[0.09] bg-[#0c0e13]/95 p-2.5 backdrop-blur-xl shadow-xl shadow-black/60 md:hidden"
        >
          <ul className="flex flex-col gap-0.5">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => {
                    playClickSound();
                    setMobileMenuOpen(false);
                  }}
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-2 pt-2 border-t border-white/[0.07] flex items-center justify-between px-3 py-1">
            <span className="font-mono text-[11px] text-zinc-500">Tactile Sound</span>
            <button
              type="button"
              onClick={handleSoundToggle}
              aria-pressed={soundState}
              className="rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300 hover:text-white cursor-pointer"
            >
              {soundState ? "On" : "Off"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
