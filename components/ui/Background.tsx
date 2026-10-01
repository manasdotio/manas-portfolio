import React from "react";

const Background: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
    {children}
  </div>
);

export default Background;
