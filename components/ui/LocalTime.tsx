"use client";

import { useEffect, useState } from "react";
import { playClickSound } from "./sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

export default function LocalTime() {
  const { city, country, timezone } = PORTFOLIO_DATA.personal;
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

  const handleCopy = async () => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(`${city}, ${country} (IST) — ${timeStr}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // The time remains visible if clipboard access is denied.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Click to copy local time"
      aria-label={`Local time in ${city}: ${timeStr} IST`}
      className="inline-flex items-center gap-1.5 hover:text-[var(--color-accent)] cursor-pointer tabular-nums"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.8" />
      </svg>
      {city}, {country} <span aria-hidden="true">·</span>
      <span aria-live="off">{copied ? "Copied" : timeStr || "IST"}</span>
    </button>
  );
}
