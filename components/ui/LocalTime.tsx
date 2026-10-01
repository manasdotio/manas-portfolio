"use client";

import { useEffect, useState } from "react";
import { playClickSound } from "./sound";

export default function LocalTime() {
  const [timeStr, setTimeStr] = useState<string>("");
  const [isAsleep, setIsAsleep] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });
        setTimeStr(formatter.format(now));

        const hourFormatter = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          hour12: false,
        });
        const hour = parseInt(hourFormatter.format(now), 10);
        setIsAsleep(hour >= 23 || hour < 7);
      } catch {
        setTimeStr("Jaipur, IN");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!timeStr) {
    return <span className="text-[11px] text-[var(--muted)]">Jaipur · IST</span>;
  }

  const handleCopy = () => {
    playClickSound();
    navigator.clipboard.writeText(`Jaipur, India (IST) — Current time: ${timeStr}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      onClick={handleCopy}
      title="Click to copy local time & timezone"
      className="group inline-flex cursor-pointer items-center gap-2 text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
    >
      <span className={`h-1.5 w-1.5 rounded-full ${isAsleep ? "bg-[var(--ochre)]" : "bg-[var(--sage)]"}`} />
      <span>Jaipur</span>
      <span className="text-[var(--faint)]">·</span>
      <span>{timeStr}</span>
      <span className={`hidden sm:inline ${isAsleep ? "text-[var(--ochre)]" : "text-[var(--sage)]"}`}>
        · {copied ? "Copied" : isAsleep ? "quiet hours" : "in the workshop"}
      </span>
    </button>
  );
}
