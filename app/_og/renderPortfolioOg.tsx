import { ImageResponse } from "next/og";
import { PORTFOLIO_DATA } from "../../data/portfolio";

export const OG_SIZE = { width: 1200, height: 630 };

export function renderPortfolioOg() {
  const { personal, skills } = PORTFOLIO_DATA;
  const topTags = skills
    .filter((s) => s.enabled)
    .slice(0, 6)
    .map((s) => s.name);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#121a23",
          backgroundImage:
            "radial-gradient(circle at 18% 18%, rgba(142,218,201,0.18), transparent 55%)",
          padding: "56px 64px",
          color: "#f4f7f6",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                backgroundColor: "#1c2733",
                border: "1px solid rgba(255,255,255,0.14)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              MS
            </div>
            <div style={{ display: "flex", fontSize: "20px", color: "#cad6df" }}>
              manassingh.dev
            </div>
          </div>

          {personal.availableForWork && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 18px",
                borderRadius: "9999px",
                backgroundColor: "rgba(16, 185, 129, 0.12)",
                border: "1px solid rgba(16, 185, 129, 0.35)",
                color: "#34d399",
                fontSize: "15px",
                fontWeight: 600,
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  backgroundColor: "#10b981",
                }}
              />
              <div style={{ display: "flex" }}>Available for roles</div>
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "72px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {personal.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "38px",
              color: "#8edac9",
              fontFamily: "serif",
              fontStyle: "italic",
            }}
          >
            {personal.role}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#b1c1ce",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            Building complete web applications, browser extensions, and real-time interfaces from database to UI.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {topTags.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  backgroundColor: "#1c2733",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontSize: "16px",
                  color: "#e5e7eb",
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", fontSize: "17px", color: "#9aaeba" }}>
            {`${personal.city}, ${personal.country}`}
          </div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}

export function renderProjectOg(slug: string) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);

  if (!project) {
    return renderPortfolioOg();
  }

  const inProgress = project.status === "In Progress";
  const projectUrl = `manassingh.dev/projects/${project.slug}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#121a23",
          backgroundImage:
            "radial-gradient(circle at 80% 18%, rgba(142,218,201,0.18), transparent 55%)",
          padding: "56px 64px",
          color: "#f4f7f6",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", fontSize: "18px", color: "#b1c1ce" }}>
            Manas Singh · Technical Case Study
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                display: "flex",
                padding: "6px 14px",
                borderRadius: "8px",
                backgroundColor: "#1c2733",
                border: "1px solid rgba(255,255,255,0.12)",
                fontSize: "16px",
                color: "#8edac9",
              }}
            >
              {String(project.year)}
            </div>
            <div
              style={{
                display: "flex",
                padding: "6px 14px",
                borderRadius: "9999px",
                backgroundColor: !inProgress
                  ? "rgba(16, 185, 129, 0.12)"
                  : "rgba(251, 191, 36, 0.12)",
                border: !inProgress
                  ? "1px solid rgba(16, 185, 129, 0.35)"
                  : "1px solid rgba(251, 191, 36, 0.35)",
                color: !inProgress ? "#34d399" : "#fbbf24",
                fontSize: "15px",
                fontWeight: 600,
              }}
            >
              {project.status}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            {project.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "26px",
              color: "#cad6df",
              maxWidth: "980px",
              lineHeight: 1.4,
            }}
          >
            {project.caseStudy.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {project.tags.slice(0, 5).map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  backgroundColor: "#1c2733",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontSize: "16px",
                  color: "#e5e7eb",
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", fontSize: "17px", color: "#8edac9" }}>
            {projectUrl}
          </div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
