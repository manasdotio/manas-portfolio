"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getEnabledProjects, PORTFOLIO_DATA } from "../../data/portfolio";
import { playClickSound } from "./sound";

type CommandItem = {
  id: string;
  title: string;
  category: "Go to" | "Projects" | "Actions";
  subtitle?: string;
  badge?: string;
  action: () => void;
};

const CATEGORY_ORDER: CommandItem["category"][] = ["Go to", "Projects", "Actions"];

export default function CommandMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl K");
  const [message, setMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const resultRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    try { localStorage.removeItem("portfolio_sound"); } catch { /* Storage may be unavailable. */ }
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcutLabel("⌘ K");
  }, []);

  const commands = useMemo<CommandItem[]>(() => {
    const close = () => setIsOpen(false);
    const openExternal = (url: string) => {
      window.open(url, "_blank", "noopener,noreferrer");
      close();
    };

    return [
      ...[
        { id: "work", title: "Selected work", hash: "projects" },
        { id: "toolkit", title: "Toolkit", hash: "stack" },
        { id: "about", title: "About", hash: "about" },
        { id: "contact", title: "Contact", hash: "contact" },
      ].map(({ id, title, hash }) => ({
        id: `nav-${id}`,
        title,
        category: "Go to" as const,
        action: () => {
          window.location.hash = hash;
          close();
        },
      })),
      ...getEnabledProjects().flatMap((project) => {
        const items: CommandItem[] = [{
          id: `project-${project.slug}`,
          title: project.name,
          category: "Projects",
          badge: "Case study",
          action: () => { window.location.href = `/projects/${project.slug}`; },
        }];
        if (project.liveUrl && project.liveUrl !== "#") {
          items.push({
            id: `project-${project.slug}-demo`,
            title: `${project.name} demo`,
            category: "Projects",
            badge: "Live",
            action: () => openExternal(project.liveUrl!),
          });
        }
        items.push({
          id: `project-${project.slug}-source`,
          title: `${project.name} source`,
          category: "Projects",
          badge: "GitHub",
          action: () => openExternal(project.githubUrl),
        });
        return items;
      }),
      {
        id: "copy-email",
        title: "Copy email address",
        subtitle: PORTFOLIO_DATA.personal.email,
        category: "Actions",
        action: () => {
          navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email)
            .then(() => setMessage("Email copied to clipboard"))
            .catch(() => setMessage("Could not copy email"));
        },
      },
      {
        id: "resume",
        title: "Open résumé",
        category: "Actions",
        badge: "PDF",
        action: () => openExternal(PORTFOLIO_DATA.personal.resumeUrl),
      },
      {
        id: "github",
        title: "GitHub profile",
        category: "Actions",
        action: () => openExternal("https://github.com/manasdotio"),
      },
      {
        id: "linkedin",
        title: "LinkedIn profile",
        category: "Actions",
        action: () => openExternal("https://www.linkedin.com/in/manasdotio"),
      },
    ];
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return commands;
    return commands.filter((command) =>
      [command.title, command.subtitle, command.badge, command.category]
        .some((value) => value?.toLowerCase().includes(query))
    );
  }, [commands, search]);

  useEffect(() => {
    setSelectedIndex(0);
    setMessage(null);
  }, [search]);

  useEffect(() => {
    if (!isOpen) {
      setSearch("");
      setMessage(null);
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) resultRefs.current[selectedIndex]?.scrollIntoView({ block: "nearest" });
  }, [isOpen, selectedIndex, filtered]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const active = document.activeElement;
      const typing = active instanceof HTMLElement &&
        (active.isContentEditable || active.matches("input, textarea, select"));

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!isOpen) playClickSound();
        setIsOpen(!isOpen);
        return;
      }
      if (event.key === "/" && !typing && !isOpen) {
        event.preventDefault();
        playClickSound();
        setIsOpen(true);
        return;
      }
      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
      } else if (active === inputRef.current && event.key === "ArrowDown" && filtered.length) {
        event.preventDefault();
        setSelectedIndex((index) => (index + 1) % filtered.length);
      } else if (active === inputRef.current && event.key === "ArrowUp" && filtered.length) {
        event.preventDefault();
        setSelectedIndex((index) => (index - 1 + filtered.length) % filtered.length);
      } else if (active === inputRef.current && event.key === "Enter") {
        event.preventDefault();
        const command = filtered[selectedIndex];
        if (command) {
          playClickSound();
          command.action();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filtered, isOpen, selectedIndex]);

  const trapFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !dialogRef.current) return;
    const controls = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("input, button"));
    if (!controls.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => { playClickSound(); setIsOpen(true); }}
        aria-label="Search this site"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--paper-light)] px-3.5 py-1.5 text-xs text-[var(--ink-soft)] transition-colors hover:border-[var(--terracotta)] hover:text-[var(--ink)]"
      >
        <svg aria-hidden="true" className="h-3.5 w-3.5 text-[var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="font-mono text-[11px] sm:font-sans sm:text-xs">Search</span>
        <kbd className="hidden font-mono text-[10px] text-[var(--muted)] sm:inline">{shortcutLabel}</kbd>
      </button>

      {isOpen && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[rgba(8,7,6,0.84)] px-4 pb-6 pt-[min(10vh,88px)]"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search and navigate"
            onKeyDown={trapFocus}
            className="w-full max-w-[560px] overflow-hidden rounded-md border border-[var(--border-default)] bg-[var(--paper-light)] text-[var(--ink)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <svg aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search sections, projects, and actions"
                placeholder="Search projects, pages, actions..."
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close search"
                className="shrink-0 rounded border border-[var(--border-default)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)] transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--terracotta)]"
              >
                ESC
              </button>
            </div>

            <div id="search-results" className="max-h-[min(55dvh,420px)] overflow-y-auto px-2 py-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[var(--muted)]">No matches. Try a project or section name.</p>
              ) : CATEGORY_ORDER.map((category) => {
                const items = filtered.filter((command) => command.category === category);
                if (!items.length) return null;
                return (
                  <div key={category} className="py-1">
                    <div className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">{category}</div>
                    {items.map((command) => {
                      const index = filtered.findIndex((item) => item.id === command.id);
                      const selected = index === selectedIndex;
                      return (
                        <button
                          key={command.id}
                          ref={(element) => { resultRefs.current[index] = element; }}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(index)}
                          onClick={() => { playClickSound(); command.action(); }}
                          className={`flex w-full items-center justify-between gap-4 rounded-sm px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--terracotta)] ${selected ? "bg-[var(--paper-deep)]" : "hover:bg-[rgba(43,36,30,0.04)]"}`}
                        >
                          <span className="min-w-0">
                            <span className="block truncate text-[13px] text-[var(--ink)]">{command.title}</span>
                            {command.subtitle && <span className="block truncate text-[11px] text-[var(--muted)]">{command.subtitle}</span>}
                          </span>
                          {command.badge && <span className="shrink-0 font-mono text-[10px] text-[var(--muted)]">{command.badge}</span>}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            <div className="border-t border-[var(--border-subtle)] px-4 py-2.5 font-mono text-[10px] text-[var(--muted)]">
              <span role="status">{message || "↑ ↓ move  ·  Enter open  ·  Esc close"}</span>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
