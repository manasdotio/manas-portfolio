import { ImageResponse } from "next/og";
import { PORTFOLIO_DATA, type Project } from "../../data/portfolio";

export const OG_SIZE = { width: 1200, height: 630 };

function renderCard(project?: Project) {
  const { personal } = PORTFOLIO_DATA;
  const title = project?.name ?? personal.name;
  const status = project?.status ?? (personal.availableForWork ? "Available for work" : null);
  const accent = "#284fe0";
  const muted = "#505159";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px 72px",
          backgroundColor: "#faf9f5",
          color: "#191a1e",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="54" height="54" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="7" fill={accent} />
              <path d="M9.5 10 5 21C10 13 15 7 14.5 11L12 20C18 11 24 5 22.5 11L20 18Q18 24 27 15" fill="none" stroke="#fffef5" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 26Q14 23 24 23" fill="none" stroke="#fffef5" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            manassingh.dev
          </div>
          {status && (
            <div style={{ display: "flex", alignItems: "center", gap: 12, color: muted, fontSize: 21 }}>
              <div style={{ width: 13, height: 13, borderRadius: 8, backgroundColor: status === "In Progress" ? "#c0780f" : "#159761" }} />
              {status}
            </div>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: 30, color: accent }}>
            {project ? `Case study by ${personal.name}` : "Full-stack developer"}
          </div>
          <div style={{ display: "flex", fontWeight: 700, fontSize: title.length > 13 ? 94 : 116, letterSpacing: "-0.065em", lineHeight: 1 }}>
            {title}<span style={{ color: accent }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 32, color: muted, maxWidth: project ? 820 : 1056, lineHeight: 1.4 }}>
            {project?.summary ?? "I build browser extensions, web apps, and the APIs behind them."}
          </div>
        </div>
        <div style={{ display: "flex", paddingTop: 26, borderTop: "1px solid #cbcbd0", fontSize: 22, color: muted }}>
          {project ? project.tags.join("   /   ") : `${personal.city}, ${personal.country}`}
        </div>
      </div>
    ),
    OG_SIZE
  );
}

export function renderPortfolioOg() {
  return renderCard();
}

export function renderProjectOg(slug: string) {
  return renderCard(PORTFOLIO_DATA.projects.find((project) => project.slug === slug));
}
