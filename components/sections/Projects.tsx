"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./Projects.module.css";
import { SOCIAL_LINKS } from "../data/links";
import { playClickSound } from "../ui/sound";
import { getEnabledProjects } from "../../data/portfolio";

const GITHUB_HREF = SOCIAL_LINKS.find((s) => s.platform === "GitHub")?.href ?? "https://github.com/manasdotio";

const Projects = () => {
  const projects = getEnabledProjects();

  return (
    <section id="projects" className={styles.section} aria-label="Selected works">
      <div className={styles.headingWrapper}>
        <div className={styles.kicker}>
          <span className={styles.kickerLine} />
          <span>01 / Work</span>
        </div>
        <h2 className={styles.headingTitle}>
          Things I&apos;ve made.
        </h2>
        <p className={styles.headingSubtitle}>
          Browser tools, interfaces, and backend systems. Each one taught me something different.
        </p>
      </div>

      <div className={styles.projectsGrid}>
        {projects.map((project, index) => {
          const isYt = project.slug === "intentional-yt";
          const isLive = project.status === "Live";

          return (
            <article
              aria-label={project.name}
              className={`${styles.projectCard} group`}
              key={project.slug}
            >
              <figure className={`${styles.imageWrap} ${isYt ? styles.intentionalImageWrap : ""}`}>
                <Image
                  src={project.image}
                  alt={isYt ? "Intentional YT hiding the YouTube home feed with its extension controls open" : `${project.name} interface preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className={styles.projectImage}
                  {...(index === 0 ? { priority: true } : { loading: "lazy" as const })}
                />
                {isYt && (
                  <figcaption className={styles.imageCaption}>
                    Firefox extension / home feed hidden
                  </figcaption>
                )}
              </figure>

              {/* Card Content */}
              <div className={styles.cardBody}>
                <div className={styles.metaRow}>
                  <span className={styles.indexText}>
                    0{index + 1} — {project.year}
                  </span>
                  <span className={styles.statusBadge}>
                    <span className={isLive ? styles.statusDot : styles.statusDotProgress} />
                    {project.status}
                  </span>
                </div>

                {isYt && (
                  <div className={styles.publishNote}>
                    Published on Firefox Add-ons
                  </div>
                )}

                <Link
                  href={`/projects/${project.slug}`}
                  onClick={() => playClickSound()}
                  className="block"
                >
                  <h3 className={styles.projectName}>{project.name}</h3>
                </Link>

                <p className={styles.description}>{project.description}</p>

                <div className={styles.tagsRow}>
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className={styles.tagPill}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className={styles.linksRow}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className={styles.caseStudyLink}
                    onClick={() => playClickSound()}
                  >
                    <span>Read Case Study</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5 inline-block">→</span>
                  </Link>
                  {project.liveUrl && project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionLink}
                      onClick={() => playClickSound()}
                    >
                      Live Demo ↗
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionLink}
                    onClick={() => playClickSound()}
                  >
                    Source ↗
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.footerNote}>
        <a
          href={GITHUB_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
          onClick={() => playClickSound()}
        >
          More projects on GitHub ↗
        </a>
      </div>
    </section>
  );
};

export default Projects;
