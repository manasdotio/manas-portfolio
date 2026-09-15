"use client";

import { useEffect, useState } from "react";
import { playClickSound } from "./sound";

type DayData = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3;
};

type ActivityData = {
  repo: string;
  pushedAt: string;
  repoUrl?: string;
  commitMessage?: string | null;
  commitSha?: string | null;
  totalRecentCommits?: number;
  days?: DayData[];
};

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

const LEVEL_COLOR: Record<0 | 1 | 2 | 3, string> = {
  0: "bg-white/[0.08] hover:bg-white/25",
  1: "bg-blue-400/40 hover:bg-blue-400/70",
  2: "bg-blue-400/75 hover:bg-blue-400/90",
  3: "bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)] hover:bg-blue-300",
};

export default function LatestPush() {
  const [data, setData] = useState<ActivityData | null>(null);
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/github-activity")
      .then((r) => r.json())
      .then((json: ActivityData) => {
        if (json.repo && json.pushedAt) {
          setData(json);
        }
      })
      .catch(() => {
        // Fail silently
      });
  }, []);

  if (!data) {
    return (
      <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 backdrop-blur-md animate-pulse">
        <span className="h-2 w-2 rounded-full bg-blue-500/40" />
        <span className="font-mono text-xs text-zinc-500">Checking GitHub activity...</span>
      </div>
    );
  }

  const relativeTime = getRelativeTime(data.pushedAt);

  return (
    <div className="inline-flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl sm:rounded-full border border-white/[0.08] bg-white/[0.02] p-2.5 px-4 backdrop-blur-md transition-all duration-300 hover:border-white/[0.18] hover:bg-white/[0.04]">
      {/* Live Status indicator + Repo */}
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>

        <span className="text-xs text-zinc-300 font-light">
          Active on GitHub:{" "}
          <a
            href={data.repoUrl || `https://github.com/manasdotio/${data.repo}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound()}
            className="font-mono font-medium text-white hover:text-blue-400 transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-blue-400"
          >
            {data.repo}
          </a>
        </span>

        <span className="font-mono text-[11px] text-zinc-500">
          · {relativeTime}
        </span>
      </div>

      {/* 30-Day Activity Sparkline */}
      {data.days && data.days.length > 0 && (
        <div className="flex items-center gap-2 pt-1 sm:pt-0 sm:pl-3 sm:border-l sm:border-white/[0.08]">
          <div className="flex items-center gap-[2px]">
            {data.days.slice(-20).map((day) => (
              <div
                key={day.date}
                onMouseEnter={() => setHoveredDay(`${day.date}: ${day.count} commit${day.count === 1 ? "" : "s"}`)}
                onMouseLeave={() => setHoveredDay(null)}
                className={`h-3 w-1.5 rounded-[1px] transition-all duration-200 cursor-pointer ${
                  LEVEL_COLOR[day.level]
                }`}
              />
            ))}
          </div>

          <span className="font-mono text-[10px] text-zinc-500 whitespace-nowrap">
            {hoveredDay || `${data.totalRecentCommits ?? 12} commits (30d)`}
          </span>
        </div>
      )}
    </div>
  );
}
