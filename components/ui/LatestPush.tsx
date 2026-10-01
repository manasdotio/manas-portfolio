"use client";

import { useEffect, useState } from "react";
import { playClickSound } from "./sound";

type ActivityData = {
  repo: string;
  pushedAt: string;
  repoUrl?: string;
};

const GITHUB_PROFILE = "https://github.com/manasdotio";

function getRelativeTime(dateStr: string): string {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const diffMin = Math.floor(diffMs / 60_000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay === 1) return "yesterday";
  if (diffDay < 30) return `${diffDay}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export default function LatestPush() {
  const [data, setData] = useState<ActivityData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/github-activity")
      .then((response) => {
        if (!response.ok) throw new Error("GitHub request failed");
        return response.json();
      })
      .then((json: ActivityData) => {
        if (json.repo && json.pushedAt) setData(json);
        else setFailed(true);
      })
      .catch(() => setFailed(true));
  }, []);

  return (
    <div aria-live="polite" className="flex max-w-full flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs leading-relaxed text-[var(--muted)]">
      <span className="font-mono text-[10px] uppercase tracking-[0.1em]">Latest on GitHub</span>
      <a
        href={data?.repoUrl || GITHUB_PROFILE}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playClickSound()}
        className="text-[var(--ink-soft)] underline decoration-[var(--border-default)] underline-offset-4 transition-colors hover:text-[var(--terracotta)]"
      >
        {data?.repo || "manasdotio"}
      </a>
      {data ? (
        <span>{getRelativeTime(data.pushedAt)}</span>
      ) : (
        <span>{failed ? "Activity unavailable" : "Checking recent work…"}</span>
      )}
    </div>
  );
}
