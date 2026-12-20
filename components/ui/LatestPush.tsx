"use client";

import { useEffect, useState } from "react";
import { playClickSound } from "./sound";

type DayData = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3;
};

type ActivityData = {
  repo: string | null;
  pushedAt: string | null;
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
  0: "bg-[var(--spark-0)]",
  1: "bg-[var(--spark-1)]",
  2: "bg-[var(--spark-2)]",
  3: "bg-[var(--spark-3)]",
};

export default function LatestPush() {
  const [data, setData] = useState<ActivityData | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/github-activity")
      .then((r) => (r.ok ? r.json() : null))
      .then((json: ActivityData | null) => {
        if (!active) return;
        if (json?.repo && json?.pushedAt) {
          setData(json);
        }
        setLoaded(true);
      })
      .catch(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!loaded) {
    return (
      <div className="inline-flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-1)] px-3.5 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-text-dim)]" />
        <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
          Syncing GitHub activity...
        </span>
      </div>
    );
  }

  if (!data?.repo || !data?.pushedAt) {
    return null;
  }

  const relativeTime = getRelativeTime(data.pushedAt);
  const days = data.days ?? [];
  const totalCommits =
    typeof data.totalRecentCommits === "number"
      ? data.totalRecentCommits
      : days.reduce((sum, d) => sum + d.count, 0);

  const commitSummary =
    totalCommits === 1 ? "1 push (30d)" : `${totalCommits} commits (30d)`;

  return (
    <div className="inline-flex flex-col sm:flex-row sm:items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-1)] px-3.5 py-2 transition-colors duration-200 hover:border-[var(--border-hover)]">
      {/* Repo + Timestamp */}
      <div className="flex items-center gap-2 text-xs">
        <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
          Latest push
        </span>
        <a
          href={data.repoUrl || `https://github.com/manasdotio/${data.repo}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playClickSound()}
          title={
            data.commitMessage
              ? `${data.commitSha ? `[${data.commitSha}] ` : ""}${data.commitMessage}`
              : undefined
          }
          className="font-mono text-[11px] font-medium text-[var(--color-text-primary)] hover:opacity-80 transition-opacity underline underline-offset-4 decoration-[var(--border-default)] hover:decoration-[var(--border-hover)]"
        >
          {data.repo}
        </a>
        <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
          · {relativeTime}
        </span>
      </div>

      {/* 30-Day Activity Sparkline */}
      {days.length > 0 && (
        <div className="flex items-center gap-2.5 sm:pl-3 sm:border-l sm:border-[var(--border-subtle)]">
          <div
            className="flex items-center gap-[2px]"
            role="img"
            aria-label={`GitHub push activity: ${commitSummary}`}
          >
            {days.map((day) => (
              <div
                key={day.date}
                title={`${day.date}: ${day.count} commit${day.count === 1 ? "" : "s"}`}
                onMouseEnter={() =>
                  setHoveredDay(
                    `${day.date}: ${day.count} commit${day.count === 1 ? "" : "s"}`
                  )
                }
                onMouseLeave={() => setHoveredDay(null)}
                className={`h-2.5 w-[3px] rounded-[1px] transition-opacity duration-150 hover:opacity-80 cursor-pointer ${
                  LEVEL_COLOR[day.level]
                }`}
              />
            ))}
          </div>

          <span className="font-mono text-[10px] text-[var(--color-text-muted)] whitespace-nowrap tabular-nums">
            {hoveredDay || commitSummary}
          </span>
        </div>
      )}
    </div>
  );
}
