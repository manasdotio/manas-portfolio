import React from "react";

const Background: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen w-full relative bg-[#07080b] selection:bg-blue-400/25 selection:text-white">
    {/* Soft overhead atmospheric wash */}
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(90% 55% at 50% 0%, rgba(148, 163, 184, 0.06) 0%, rgba(7, 8, 11, 0) 70%)",
      }}
    />

    {/* Faint architectural grid lines fading out radially */}
    <div
      className="fixed inset-0 z-0 pointer-events-none opacity-[0.28] hidden md:block"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)",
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
