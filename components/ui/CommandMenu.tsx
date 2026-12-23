"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { playClickSound, playToggleSound, isSoundEnabled, setSoundEnabled } from "./sound";
import { useTheme } from "./theme";
import { PORTFOLIO_DATA } from "../../data/portfolio";

type CommandItem = {
  id: string;
  title: string;
  category: "Navigation" | "Projects" | "Actions" | "Preferences";
  subtitle?: string;
  badge?: string;
  action: () => void;
};

export default function CommandMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [soundState, setSoundState] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState<string | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const wasOpenRef = useRef(false);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSoundState(isSoundEnabled());
    const handleSoundChange = () => setSoundState(isSoundEnabled());
    window.addEventListener("portfolio_sound_change", handleSoundChange);
    return () => window.removeEventListener("portfolio_sound_change", handleSoundChange);
  }, []);

  const navigateToSection = (sectionId: string) => {
    setIsOpen(false);
    if (pathname === "/") {
      window.location.hash = sectionId;
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  const commands: CommandItem[] = useMemo(() => {
    const githubHref =
      PORTFOLIO_DATA.socialLinks.find((s) => s.platform === "GitHub")?.href ??
      "https://github.com/manasdotio";
    const linkedinHref =
      PORTFOLIO_DATA.socialLinks.find((s) => s.platform === "LinkedIn")?.href ??
      "https://www.linkedin.com/in/manasdotio";

    return [
      // Navigation
      {
        id: "nav-work",
        title: "Jump to Work",
        category: "Navigation",
        badge: "Projects",
        action: () => navigateToSection("projects"),
      },
      {
        id: "nav-stack",
        title: "Jump to Skills",
        category: "Navigation",
        badge: "Skills",
        action: () => navigateToSection("stack"),
      },
      {
        id: "nav-about",
        title: "Jump to About & Timeline",
        category: "Navigation",
        badge: "Bio",
        action: () => navigateToSection("about"),
      },
      {
        id: "nav-contact",
        title: "Jump to Contact",
        category: "Navigation",
        badge: "Get in touch",
        action: () => navigateToSection("contact"),
      },

      // Projects — case studies, live demos, and source links
      ...PORTFOLIO_DATA.projects
        .filter((p) => p.enabled)
        .flatMap((p) => {
          const entries: CommandItem[] = [
            {
              id: `proj-${p.slug}-study`,
              title: `${p.name} — Case Study`,
              subtitle: `/projects/${p.slug}`,
              category: "Projects",
              badge: "Case Study",
              action: () => {
                router.push(`/projects/${p.slug}`);
                setIsOpen(false);
              },
            },
          ];

          if (p.liveUrl && p.liveUrl !== "#") {
            entries.push({
              id: `proj-${p.slug}-live`,
              title: `${p.name} — ${p.status === "Live" ? "Live Demo" : "Preview"}`,
              subtitle: p.liveUrl.replace("https://", ""),
              category: "Projects",
              badge: p.status,
              action: () => {
                window.open(p.liveUrl, "_blank", "noopener,noreferrer");
                setIsOpen(false);
              },
            });
          }

          entries.push({
            id: `proj-${p.slug}-gh`,
            title: `${p.name} — Source Code`,
            subtitle: p.githubUrl.replace("https://", ""),
            category: "Projects",
            badge: "GitHub",
            action: () => {
              window.open(p.githubUrl, "_blank", "noopener,noreferrer");
              setIsOpen(false);
            },
          });

          return entries;
        }),

      // Actions
      {
        id: "act-copy-email",
        title: "Copy Email Address",
        subtitle: PORTFOLIO_DATA.personal.email,
        category: "Actions",
        badge: "Clipboard",
        action: async () => {
          try {
            await navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
            setCopiedMessage("Copied! Talk soon.");
          } catch {
            setCopiedMessage("Couldn’t copy. Select the address below.");
            return;
          }
          setTimeout(() => {
            setCopiedMessage(null);
            setIsOpen(false);
          }, 1200);
        },
      },
      {
        id: "act-resume",
        title: "Download Resume",
        subtitle: "Opens resume PDF in new tab",
        category: "Actions",
        badge: "PDF",
        action: () => {
          window.open(PORTFOLIO_DATA.personal.resumeUrl, "_blank", "noopener,noreferrer");
          setIsOpen(false);
        },
      },
      {
        id: "act-gh",
        title: "View GitHub Profile",
        subtitle: githubHref.replace("https://", ""),
        category: "Actions",
        badge: "Profile",
        action: () => {
          window.open(githubHref, "_blank", "noopener,noreferrer");
          setIsOpen(false);
        },
      },
      {
        id: "act-linkedin",
        title: "View LinkedIn Profile",
        subtitle: linkedinHref.replace("https://www.", ""),
        category: "Actions",
        badge: "Network",
        action: () => {
          window.open(linkedinHref, "_blank", "noopener,noreferrer");
          setIsOpen(false);
        },
      },

      // Preferences
      {
        id: "pref-theme",
        title: theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode",
        subtitle: "Change the color theme",
        category: "Preferences",
        badge: theme === "light" ? "LIGHT" : "DARK",
        action: () => {
          const next = toggleTheme();
          playToggleSound(next === "light");
          setIsOpen(false);
        },
      },
      {
        id: "pref-sound",
        title: soundState ? "Disable Tactile Sounds" : "Enable Tactile Sounds",
        subtitle: "Synthesized Web Audio clicks on interactions",
        category: "Preferences",
        badge: soundState ? "ON" : "OFF",
        action: () => {
          const next = !soundState;
          setSoundEnabled(next);
          setSoundState(next);
          playToggleSound(next);
        },
      },
    ];
  }, [soundState, theme, toggleTheme, pathname, router]);

  const filtered = useMemo(() => {
    if (!search.trim()) return commands;
    const q = search.toLowerCase();
    return commands.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.subtitle && c.subtitle.toLowerCase().includes(q)) ||
        c.category.toLowerCase().includes(q)
    );
  }, [commands, search]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  useEffect(() => {
    if (isOpen) {
      itemRefs.current[selectedIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex, isOpen]);

  // Global keybindings + modal focus trap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      const activeTag = document.activeElement?.tagName;
      const isInput = activeTag === "INPUT" || activeTag === "TEXTAREA";

      const shortcut = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (!isOpen && (shortcut || (e.key === "/" && !isInput))) {
        previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }

      if (shortcut) {
        e.preventDefault();
        setIsOpen((prev) => {
          if (!prev) playClickSound();
          return !prev;
        });
        return;
      }

      if (e.key === "/" && !isInput && !isOpen) {
        e.preventDefault();
        playClickSound();
        setIsOpen(true);
        return;
      }

      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        playClickSound();
        setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        playClickSound();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
      } else if (e.key === "Enter") {
        if (document.activeElement === inputRef.current) {
          e.preventDefault();
          const target = filtered[selectedIndex];
          if (target) {
            playClickSound();
            target.action();
          }
        }
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'input, button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, selectedIndex]);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      inputRef.current?.focus({ preventScroll: true });
    } else {
      setSearch("");
      setCopiedMessage(null);
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const previous = previousFocus.current;
        const target = previous?.isConnected ? previous : triggerRef.current;
        target?.focus({ preventScroll: true });
        previousFocus.current = null;
      }
    }
  }, [isOpen]);

  if (!isOpen) {
    return (
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          playClickSound();
          setIsOpen(true);
        }}
        title="Open command palette (Ctrl/⌘ K)"
        aria-keyshortcuts="Control+k Meta+k /"
        className="group inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--chip-bg)] px-2 sm:px-3 py-1.5 text-xs text-[var(--color-text-muted)] transition-colors duration-200 hover:border-[var(--border-hover)] hover:text-[var(--color-text-primary)] cursor-pointer"
      >
        <svg className="h-3.5 w-3.5 text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-text-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="sr-only sm:not-sr-only">Search</span>
        <kbd aria-hidden="true" className="hidden sm:inline-block rounded bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-muted)] group-hover:text-[var(--color-text-primary)]">
          /
        </kbd>
      </button>
    );
  }

  const activeCommandId = filtered[selectedIndex]?.id;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 p-4 pt-[8dvh] backdrop-blur-sm animate-in fade-in duration-150"
      onClick={() => setIsOpen(false)}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--surface-1)] shadow-2xl shadow-black/25"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-[var(--border-subtle)] px-4 py-3">
          <svg className="h-4 w-4 text-[var(--color-text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type a command or jump to..."
            aria-label="Search commands"
            aria-controls="command-menu-list"
            aria-activedescendant={activeCommandId ? `cmd-option-${activeCommandId}` : undefined}
            className="ml-3 w-full bg-transparent font-sans text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] outline-none"
          />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Esc — close command palette"
            className="cursor-pointer rounded border border-[var(--border-default)] bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            ESC
          </button>
        </div>

        {copiedMessage && (
          <div
            role="status"
            aria-live="polite"
            className="border-b border-[var(--border-default)] px-4 py-2 text-center text-sm text-accent"
          >
            {copiedMessage}
          </div>
        )}

        {/* Results List */}
        <div
          id="command-menu-list"
          role="listbox"
          aria-label="Available commands"
          className="max-h-[min(360px,50dvh)] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-[var(--color-text-muted)]">
              No commands matching &ldquo;{search}&rdquo;
            </div>
          ) : (
            filtered.map((cmd, i) => {
              const isSelected = i === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  id={`cmd-option-${cmd.id}`}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    playClickSound();
                    cmd.action();
                  }}
                  onMouseEnter={() => setSelectedIndex(i)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${
                    isSelected
                      ? "bg-[var(--surface-3)] text-[var(--color-text-primary)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  <div className="flex min-w-0 flex-col gap-0.5 [overflow-wrap:anywhere]">
                    <span className="font-medium text-[var(--color-text-primary)]">{cmd.title}</span>
                    {cmd.subtitle && (
                      <span className="font-mono text-[11px] text-[var(--color-text-muted)]">{cmd.subtitle}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {cmd.badge && (
                      <span className="rounded bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-text-muted)] border border-[var(--border-subtle)]">
                        {cmd.badge}
                      </span>
                    )}
                    {isSelected && (
                      <span className="font-mono text-[10px] text-[var(--color-accent-strong)]">↵</span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Palette Footer Help */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--surface-0)] px-4 py-2.5 text-[11px] text-[var(--color-text-muted)]">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded bg-[var(--surface-2)] px-1 py-0.5 font-mono text-[10px]">↑</kbd>{" "}
              <kbd className="rounded bg-[var(--surface-2)] px-1 py-0.5 font-mono text-[10px]">↓</kbd> navigate
            </span>
            <span>
              <kbd className="rounded bg-[var(--surface-2)] px-1 py-0.5 font-mono text-[10px]">↵</kbd> select
            </span>
          </div>
          <div>
            <span>Sound: </span>
            <button
              type="button"
              onClick={() => {
                const next = !soundState;
                setSoundEnabled(next);
                setSoundState(next);
                playToggleSound(next);
              }}
              className="font-mono text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer underline underline-offset-2"
            >
              {soundState ? "On" : "Off"}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
