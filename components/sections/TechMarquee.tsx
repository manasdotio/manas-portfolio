"use client";

import styles from "./TechMarquee.module.css";
import type { IconType } from "../ui/techIcons";
import {
  SiDocker,
  SiExpress,
  SiFramer,
  SiGit,
  SiGraphql,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTrpc,
  SiTypescript,
  SiVercel,
  SiFirefoxbrowser,
  SiVite,
} from "../ui/techIcons";
import { PORTFOLIO_DATA, SkillCategory } from "../../data/portfolio";
import { doesProjectMatchTech, useTechFilter } from "../ui/stackFilter";

const ICON_MAP: Record<string, IconType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Framer Motion": SiFramer,
  Vite: SiVite,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  "REST APIs": SiNodedotjs,
  GraphQL: SiGraphql,
  tRPC: SiTrpc,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  Prisma: SiPrisma,
  MongoDB: SiMongodb,
  "Browser Extension": SiFirefoxbrowser,
  Docker: SiDocker,
  Vercel: SiVercel,
  Git: SiGit,
  Linux: SiLinux,
};

const CATEGORY_META: Record<
  SkillCategory,
  { label: string; index: string }
> = {
  frontend: { label: "Frontend & UI", index: "01" },
  backend: { label: "Backend & Systems", index: "02" },
  database: { label: "Data & Storage", index: "03" },
  infra: { label: "Tools & Infra", index: "04" },
};

const CATEGORIES: SkillCategory[] = ["frontend", "backend", "database", "infra"];

const TechMarquee = () => {
  const { selectedTech, toggleTechFilter } = useTechFilter();
  const enabledSkills = PORTFOLIO_DATA.skills.filter((s) => s.enabled);
  const enabledProjects = PORTFOLIO_DATA.projects.filter((p) => p.enabled);

  const stackGroups = CATEGORIES.map((cat) => {
    const meta = CATEGORY_META[cat];
    const items = enabledSkills
      .filter((s) => s.category === cat)
      .map((s) => {
        const matchCount = enabledProjects.filter((p) =>
          doesProjectMatchTech(p.tags, s.name)
        ).length;

        return {
          name: s.name,
          icon: ICON_MAP[s.name] ?? SiReact,
          matchCount,
        };
      });

    return {
      category: cat,
      label: meta.label,
      index: meta.index,
      items,
    };
  }).filter((group) => group.items.length > 0);

  const handleFilterClick = (skillName: string) => {
    const next = toggleTechFilter(skillName);
    if (next) {
      document
        .getElementById("projects")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="stack" className={styles.section} aria-label="Capabilities and stack">
      <div className={styles.headingWrapper}>
        <div className={styles.kicker}>
          <span className={styles.kickerIndex}>02</span>
          <span className={styles.kickerDivider} aria-hidden="true">/</span>
          <span>Capabilities</span>
        </div>
        <h2 className={styles.headingTitle}>
          Core Stack &amp; Tooling.
        </h2>
        <p className={styles.headingSubtitle}>
          Focused on typed interfaces, resilient REST APIs, relational and document stores, and browser extension runtimes.
        </p>
      </div>

      <div className={styles.stackMatrix}>
        {stackGroups.map((group) => (
          <article className={styles.stackCell} key={group.label}>
            <div className={styles.cardHead}>
              <span className={styles.categoryIndex}>{group.index}</span>
              <h3 className={styles.categoryLabel}>{group.label}</h3>
            </div>

            <div className={styles.skillsList}>
              {group.items.map((item) => {
                const IconComponent = item.icon;
                const isInteractive = item.matchCount > 0;
                const isActive = selectedTech === item.name;

                if (isInteractive) {
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => handleFilterClick(item.name)}
                      aria-pressed={isActive}
                      title={`Filter projects by ${item.name}`}
                      className={`${styles.skillItem} ${styles.skillButton} ${
                        isActive ? styles.skillItemActive : ""
                      }`}
                    >
                      <IconComponent size={14} className={styles.skillIcon} />
                      <span className="flex-1 text-left">{item.name}</span>
                      <span className={styles.skillCount}>{item.matchCount}</span>
                    </button>
                  );
                }

                return (
                  <div key={item.name} className={styles.skillItem}>
                    <IconComponent size={14} className={styles.skillIcon} />
                    <span>{item.name}</span>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TechMarquee;
