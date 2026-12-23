"use client";
import { useRef, useState } from "react";

export default function PlaybackDemo() {
  const player = useRef<HTMLVideoElement>(null);
  const [saved, setSaved] = useState<number>();
  return (
    <section
      aria-label="Playback demo"
      className="mb-12 grid items-center gap-6 rounded-2xl border border-[var(--border-default)] bg-[var(--surface-1)] p-5 sm:grid-cols-2"
    >
      <video
        ref={player}
        className="w-full rounded-lg bg-black"
        width="384"
        height="260"
        controls
        playsInline
        preload="none"
        poster="/assets/desktop-day.png"
        aria-label="Silent pixel art sunset over a lake"
        src="/assets/lake.webm"
        onPause={(e) => {
          const v = e.currentTarget;
          if (!v.ended && v.currentTime > 0) setSaved(v.currentTime);
        }}
      />
      <div>
        <h2 className="text-xl">Pick up where you left off</h2>
        <p className="my-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          Pause the silent clip to bookmark a moment, then scrub ahead and jump
          back. This demo keeps your place only on this page.
        </p>
        <button
          className="cursor-pointer rounded-lg border border-[var(--border-default)] px-3 py-2 text-sm disabled:cursor-default disabled:opacity-70"
          disabled={saved === undefined}
          onClick={() => {
            if (player.current && saved !== undefined) {
              player.current.currentTime = saved;
              void player.current.play();
            }
          }}
        >
          {saved === undefined
            ? "No bookmark yet"
            : "Resume at " + saved.toFixed(1) + "s"}
        </button>
      </div>
    </section>
  );
}
