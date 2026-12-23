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
  frontend: "Frontend",
  backend: "Backend",
  database: "Databases",
  infra: "Developer tools",
};

const CATEGORIES: SkillCategory[] = ["frontend", "backend", "database", "infra"];

const TechMarquee = () => {
  const stackGroups = CATEGORIES.map((category) => ({
    label: CATEGORY_LABELS[category],
    items: PORTFOLIO_DATA.skills.filter((s) => s.enabled && s.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="stack" className="portfolio-section" aria-label="Skills">
      <h2 className="section-title">Tools I use</h2>
      <div className={styles.stackMatrix}>
        {stackGroups.map((group) => (
          <article className={styles.stackCell} key={group.label}>
            <h3 className={styles.categoryLabel}>{group.label}</h3>
            <div className={styles.skillsList}>
              {group.items.map((item) => {
                const IconComponent = ICON_MAP[item.name] ?? SiReact;
                return (
                  <div key={item.name} className={styles.skillItem}>
                    <IconComponent size={18} className={styles.skillIcon} />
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
