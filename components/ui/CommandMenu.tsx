"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { playClickSound, playToggleSound, isSoundEnabled, setSoundEnabled } from "./sound";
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

  useEffect(() => {
    setSoundState(isSoundEnabled());
    const handleSoundChange = () => setSoundState(isSoundEnabled());
    window.addEventListener("portfolio_sound_change", handleSoundChange);
    return () => window.removeEventListener("portfolio_sound_change", handleSoundChange);
  }, []);

  const navigateToSection = (sectionId: string) => {
    setIsOpen(false);
    if (pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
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
        title: "Jump to Selected Work",
        category: "Navigation",
        badge: "Projects",
        action: () => navigateToSection("projects"),
      },
      {
        id: "nav-stack",
        title: "Jump to Capabilities & Stack",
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
              title: `${p.name} — Live Demo`,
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
        action: () => {
          navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
          setCopiedMessage("Email copied to clipboard!");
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
  }, [soundState, pathname, router]);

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
      const activeTag = document.activeElement?.tagName;
      const isInput = activeTag === "INPUT" || activeTag === "TEXTAREA";

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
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
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setSearch("");
      setCopiedMessage(null);
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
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
        title="Open Command Palette (⌘K)"
        aria-label="Open Command Palette"
        className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs text-zinc-400 transition-colors duration-200 hover:border-white/[0.16] hover:bg-white/[0.04] hover:text-zinc-100 cursor-pointer"
      >
        <svg className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover:text-zinc-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="font-mono text-[11px] sm:font-sans sm:text-xs">Search</span>
        <kbd className="hidden sm:inline-block rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 group-hover:text-zinc-200">
          ⌘K
        </kbd>
      </button>
    );
  }

  const activeCommandId = filtered[selectedIndex]?.id;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 p-4 pt-16 sm:pt-24 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={() => setIsOpen(false)}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0c0e15] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-white/[0.06] px-4 py-3">
          <svg className="h-4 w-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
            className="ml-3 w-full bg-transparent font-sans text-sm text-white placeholder-[#808080] outline-none"
          />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close command palette"
            className="cursor-pointer rounded border border-white/[0.10] bg-[#1a1d28] px-1.5 py-0.5 font-mono text-[10px] text-[#b3b3b3] hover:text-white"
          >
            ESC
          </button>
        </div>

        {copiedMessage && (
          <div
            role="status"
            aria-live="polite"
            className="bg-green-500/10 border-b border-green-500/20 px-4 py-2 text-center font-mono text-xs text-green-400"
          >
            {copiedMessage}
          </div>
        )}

        {/* Results List */}
        <div
          id="command-menu-list"
          role="listbox"
          aria-label="Available commands"
          className="max-h-[360px] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#808080]">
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
                      ? "bg-[#232838] text-white"
                      : "text-[#b3b3b3] hover:bg-[#12141c] hover:text-white"
                  }`}
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium text-white">{cmd.title}</span>
                    {cmd.subtitle && (
                      <span className="font-mono text-[11px] text-[#808080]">{cmd.subtitle}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {cmd.badge && (
                      <span className="rounded bg-[#12151c] px-2 py-0.5 font-mono text-[10px] text-zinc-400 border border-white/[0.08]">
                        {cmd.badge}
                      </span>
                    )}
                    {isSelected && (
                      <span className="font-mono text-[10px] text-sky-300">↵</span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Palette Footer Help */}
        <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#07080b] px-4 py-2.5 text-[11px] text-zinc-500">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded bg-[#1a1d28] px-1 py-0.5 font-mono text-[10px]">↑</kbd>{" "}
              <kbd className="rounded bg-[#1a1d28] px-1 py-0.5 font-mono text-[10px]">↓</kbd> navigate
            </span>
            <span>
              <kbd className="rounded bg-[#1a1d28] px-1 py-0.5 font-mono text-[10px]">↵</kbd> select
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
              className="font-mono text-[#b3b3b3] hover:text-white cursor-pointer underline underline-offset-2"
            >
              {soundState ? "On" : "Off"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
