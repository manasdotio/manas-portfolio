"use client";

import { useEffect, useState } from "react";
import { playClickSound } from "./sound";

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    playClickSound();
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <button
      type="button"
      onClick={copyEmail}
      className="cursor-pointer py-2 text-left text-sm text-accent transition-colors hover:text-accent-strong"
    >
      <span aria-live="polite">
        {status === "copied" ? "Copied! Talk soon ✓" :
          status === "error" ? "Couldn’t copy. Select the address above." : "Copy email address"}
      </span>
    </button>
  );
}
