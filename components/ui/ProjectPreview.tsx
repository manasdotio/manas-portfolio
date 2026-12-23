"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProjectPreview({ name, image, original }: {
  name: string;
  image: string;
  original?: string;
}) {
  const [before, setBefore] = useState(false);

  return (
    <figure className="mb-16 overflow-hidden rounded-[14px] border border-[var(--border-default)] bg-[var(--surface-stage)]">
      <Image
        src={before && original ? original : image}
        alt={before ? "YouTube before filtering recommendations" : name + " preview"}
        width={1200}
        height={675}
        priority
        sizes="(max-width: 768px) 100vw, 896px"
        className="w-full h-auto object-contain max-h-[540px]"
      />
      {original && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[var(--surface-1)] px-4 py-2 text-sm">
          <span aria-live="polite">{before ? "Original YouTube" : "With " + name}</span>
          <button
            type="button"
            className="cursor-pointer py-3 text-accent hover:underline"
            onClick={() => setBefore(!before)}
          >
            {before ? "Show focused view" : "Show original"}
          </button>
        </figcaption>
      )}
    </figure>
  );
}
