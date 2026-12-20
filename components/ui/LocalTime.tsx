"use client";

import { useEffect, useState } from "react";
import { playClickSound } from "./sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

export default function LocalTime() {
  const { city, timezone } = PORTFOLIO_DATA.personal;
  const [timeStr, setTimeStr] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: timezone,
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });
        setTimeStr(formatter.format(now));
      } catch {
        setTimeStr("");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 15_000);
    return () => clearInterval(interval);
  }, [timezone]);

  if (!timeStr) {
    return (
      <span className="font-mono text-[11px] text-zinc-500">
        {city} · IST
      </span>
    );
  }

  const handleCopy = () => {
    playClickSound();
    navigator.clipboard.writeText(`${city}, India (IST) — ${timeStr}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Click to copy local time"
      aria-label={`Local time in ${city}: ${timeStr} IST`}
      className="inline-flex items-center gap-2 font-mono text-[11px] text-zinc-400 transition-colors hover:text-zinc-200 cursor-pointer tabular-nums"
    >
      <span>{city}</span>
      <span className="text-zinc-700" aria-hidden="true">/</span>
      <span className="text-zinc-300">{copied ? "Copied" : `${timeStr} IST`}</span>
    </button>
  );
}
