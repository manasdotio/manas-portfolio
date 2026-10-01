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

const CATEGORY_LABELS: Record<SkillCategory, string> = {
  frontend: "Interfaces",
  backend: "APIs",
  database: "Data",
  infra: "Tools",
};

const CATEGORIES: SkillCategory[] = ["frontend", "backend", "database", "infra"];

const TechMarquee = () => {
  const enabledSkills = PORTFOLIO_DATA.skills.filter((s) => s.enabled);

  const stackGroups = CATEGORIES.map((cat) => {
    const items = enabledSkills
      .filter((s) => s.category === cat)
      .map((s) => ({
        name: s.name,
        icon: ICON_MAP[s.name] ?? SiReact,
      }));

    return {
      category: cat,
      label: CATEGORY_LABELS[cat],
      items,
    };
  }).filter((group) => group.items.length > 0);

  return (
    <section id="stack" className={styles.section} aria-label="Capabilities and stack">
      <div className={styles.headingWrapper}>
        <div className={styles.kicker}>
          <span className={styles.kickerLine} />
          <span>02 / Toolkit</span>
        </div>
        <h2 className={styles.headingTitle}>
          Tools I reach for.
        </h2>
      </div>

      <div className={styles.stackGrid}>
        {stackGroups.map((group) => (
          <article className={styles.stackCard} key={group.label}>
            <div className={styles.cardHead}>
              <h3 className={styles.categoryLabel}>{group.label}</h3>
            </div>

            <div className={styles.skillsList}>
              {group.items.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.name} className={styles.skillItem}>
                    <IconComponent size={15} className={styles.skillIcon} />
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
