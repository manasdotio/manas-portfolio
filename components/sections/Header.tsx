"use client";

import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import ThemeToggle from "../ui/ThemeToggle";
import { playClickSound } from "../ui/sound";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) => document.querySelector(href));
    function updateSection() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const marker = Math.max(105, window.innerHeight * 0.25);
      const current = sections.filter((section) => section && section.getBoundingClientRect().top <= marker).pop();
      setActive(atEnd ? "#contact" : current ? `#${current.id}` : "");
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  function closeMenu() {
    playClickSound();
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 -mx-6 bg-[var(--surface-glass-scrolled)] px-6 backdrop-blur-xl sm:-mx-10 sm:px-10">
      <nav
        ref={nav}
        aria-label="Primary navigation"
        className="relative grid grid-cols-[1fr_auto] items-center border-b border-[var(--border-subtle)] py-2 md:grid-cols-[1fr_auto_1fr] md:py-5"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <a href="#main" onClick={closeMenu} className="justify-self-start text-[21px] font-bold tracking-[-1px] md:text-[23px]">
          Manas<span className="text-accent">.</span>
        </a>
        <div className="flex items-center justify-self-end gap-2 md:col-start-3 md:gap-4">
          <ThemeToggle className="size-11 [&>svg]:size-[17px]" />
          <a
            href={PORTFOLIO_DATA.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 text-sm text-accent hover:text-accent-strong md:text-[15px]"
            onClick={closeMenu}
          >
            Résumé ↗
          </a>
          <button
            type="button"
            ref={toggle}
            onClick={() => {
              playClickSound();
              setOpen(!open);
            }}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="nav-links"
            className="-mr-2 grid size-11 cursor-pointer place-items-center md:hidden"
          >
            <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path strokeLinecap="round" d={open ? "M6 6l12 12M6 18L18 6" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>

        <ul
          id="nav-links"
          className={`${open ? "flex" : "hidden"} flex-col max-md:absolute max-md:inset-x-0 max-md:top-full max-md:max-h-[70dvh] max-md:overflow-auto max-md:rounded-b-xl max-md:border max-md:border-[var(--border-subtle)] max-md:bg-[var(--surface-panel)] max-md:p-3 max-md:shadow-lg md:col-start-2 md:row-start-1 md:flex md:flex-row md:gap-4`}
        >
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={active === href ? "location" : undefined}
                onClick={closeMenu}
                className="block rounded-lg px-3 py-3 text-[15px] text-[var(--color-text-secondary)] transition-colors hover:text-accent"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
