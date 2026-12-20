import React from "react";

const Background: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen w-full relative bg-[var(--surface-0)] text-[var(--color-text-primary)]">
    {/* Soft overhead atmospheric wash */}
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(90% 55% at 50% 0%, var(--wash-color) 0%, transparent 70%)",
      }}
    />

    {/* Faint architectural grid lines fading out radially */}
    <div
      className="fixed inset-0 z-0 pointer-events-none opacity-[0.45] hidden md:block"
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage:
          "radial-gradient(ellipse 80% 60% at 50% 10%, #000 30%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 60% at 50% 10%, #000 30%, transparent 100%)",
      }}
    />

    <div className="relative z-10">{children}</div>
  </div>
);

export default Background;
