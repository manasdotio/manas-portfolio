"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CommandMenu from "../ui/CommandMenu";
import ThemeToggle from "../ui/ThemeToggle";
import { playClickSound, playToggleSound, isSoundEnabled, setSoundEnabled } from "../ui/sound";
import { useTheme } from "../ui/theme";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: PORTFOLIO_DATA.personal.resumeUrl },
];

const Header = () => {
  const [soundState, setSoundState] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, mounted, toggleTheme } = useTheme();

  useEffect(() => {
    setSoundState(isSoundEnabled());
    const handleSoundChange = () => setSoundState(isSoundEnabled());
    window.addEventListener("portfolio_sound_change", handleSoundChange);
    return () => window.removeEventListener("portfolio_sound_change", handleSoundChange);
  }, []);

  const handleSoundToggle = () => {
    const next = !soundState;
    setSoundEnabled(next);
    setSoundState(next);
    playToggleSound(next);
  };

  return (
    <header className="sticky top-0 z-50 bg-[var(--surface-0)]">
      <nav
        aria-label="Primary navigation"
        className="flex h-17 items-center justify-between border-b border-[var(--border-default)] md:grid md:h-21 md:grid-cols-[1fr_auto_1fr]"
      >
        {/* Wordmark */}
        <Link
          href="/" aria-label="Manas Singh home"
          onClick={() => playClickSound()}
          className="w-fit text-[var(--color-accent-strong)]"
        >
          <svg width="57" height="42" viewBox="0 0 62 44" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path strokeWidth="3.8" d="M4 30Q11 20 13 10L6 31C19 11 24 5 21 15L16 29C36 0 33 11 28 24Q24 36 42 17M52 9C55 2 33 14 42 18C54 23 42 29 36 28Q29 26 52 21"/>
            <path strokeWidth="2" d="M8 38Q25 31 50 32"/>
            <circle cx="56" cy="25" r="2.7" fill="currentColor" stroke="none"/>
          </svg>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-6 md:flex lg:gap-9">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => playClickSound()}
                target={href.startsWith("#") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
              >
                {label}
                {!href.startsWith("#") && <span aria-hidden="true"> ↗</span>}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Utility */}
        <div className="flex items-center justify-self-end gap-1 sm:gap-2">
          <CommandMenu />
          <span className="mx-1 hidden h-4 w-px bg-[var(--border-default)] sm:block" />

          {/* Sound Toggle (desktop) */}
          <button
            type="button"
            onClick={handleSoundToggle}
            aria-label={soundState ? "Mute tactile sound" : "Enable tactile sound"}
            aria-pressed={soundState}
            title={soundState ? "Mute sound" : "Enable tactile sound"}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg p-1.5 transition-colors duration-200 cursor-pointer ${
              soundState
                ? "text-[var(--color-accent)] bg-[var(--chip-active-bg)]"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--chip-bg)]"
            }`}
          >
            {soundState ? (
              <svg className="size-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            ) : (
              <svg className="size-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            )}
          </button>

          <ThemeToggle className="[&_svg]:size-[18px] text-[var(--color-text-primary)]" />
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
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--chip-bg)] p-1.5 text-[var(--color-text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--color-text-primary)] cursor-pointer"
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
          className="absolute mt-2 w-full rounded-xl border border-[var(--border-default)] bg-[var(--surface-panel)] p-2.5 backdrop-blur-xl shadow-xl shadow-black/15 md:hidden"
        >
          <ul className="flex flex-col gap-0.5">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("#") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  onClick={() => {
                    playClickSound();
                    setMobileMenuOpen(false);
                  }}
                  className="block rounded-lg px-3 py-2 text-sm text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--chip-bg)] hover:text-[var(--color-text-primary)]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-2 pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between px-3 py-1.5">
            <span className="font-mono text-[11px] text-[var(--color-text-muted)]">Appearance</span>
            <button
              type="button"
              onClick={() => {
                const next = toggleTheme();
                playToggleSound(next === "light");
              }}
              className="rounded-md border border-[var(--border-default)] bg-[var(--chip-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              {mounted && theme === "light" ? "Light" : "Dark"}
            </button>
          </div>

          <div className="pt-1 flex items-center justify-between px-3 py-1.5">
            <span className="font-mono text-[11px] text-[var(--color-text-muted)]">Tactile Sound</span>
            <button
              type="button"
              onClick={handleSoundToggle}
              aria-pressed={soundState}
              className="rounded-md border border-[var(--border-default)] bg-[var(--chip-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer"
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
