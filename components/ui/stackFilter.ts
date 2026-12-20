"use client";

import { useEffect, useState } from "react";
import { playClickSound } from "./sound";

let activeTechFilter: string | null = null;

const TAG_ALIASES: Record<string, string[]> = {
  "Tailwind CSS": ["tailwind", "tailwind css"],
  Tailwind: ["tailwind", "tailwind css"],
};

function normalizeTag(value: string): string {
  return value.trim().toLowerCase();
}

export function doesProjectMatchTech(projectTags: string[], tech: string): boolean {
  const normalizedTech = normalizeTag(tech);
  const candidates = TAG_ALIASES[tech] ?? [normalizedTech];

  return projectTags.some((tag) => {
    const normalizedProjectTag = normalizeTag(tag);
    return candidates.includes(normalizedProjectTag);
  });
}

export function getSelectedTech(): string | null {
  return activeTechFilter;
}

export function setTechFilter(tech: string | null): void {
  activeTechFilter = tech;
  playClickSound();
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("portfolio_tech_filter", { detail: tech }));
  }
}

export function toggleTechFilter(tech: string): string | null {
  const next = activeTechFilter === tech ? null : tech;
  setTechFilter(next);
  return next;
}

export function useTechFilter() {
  const [selectedTech, setSelected] = useState<string | null>(activeTechFilter);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<string | null>;
      setSelected(custom.detail);
    };

    window.addEventListener("portfolio_tech_filter", handler);
    return () => window.removeEventListener("portfolio_tech_filter", handler);
  }, []);

  return {
    selectedTech,
    setTechFilter,
    toggleTechFilter,
  };
}
