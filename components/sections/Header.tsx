"use client";

import Link from "next/link";
import CommandMenu from "../ui/CommandMenu";
import { playClickSound } from "../ui/sound";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--paper)]">
      <nav
        className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[var(--border-subtle)] px-1 py-3 sm:px-2"
      >
        <Link
          href="/"
          onClick={() => playClickSound()}
          className="group flex items-baseline gap-1 px-2 text-[var(--ink)]"
        >
          <span className="text-[15px] font-semibold tracking-[-0.04em]">Manas</span>
          <span className="font-instrument text-[25px] italic leading-none text-[var(--terracotta)] transition-transform duration-300 group-hover:-rotate-12">
            .
          </span>
        </Link>

        <ul className="hidden items-center gap-5 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--muted)] sm:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => playClickSound()}
                className="site-link"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <CommandMenu />

          <a
            href="mailto:manasdotio@gmail.com"
            onClick={() => playClickSound()}
            className="site-link ml-3 text-[11px] font-medium text-[var(--ink-soft)]"
          >
            Email me
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
