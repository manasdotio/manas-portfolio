"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Projects.module.css";
import { playClickSound, playToggleSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const Projects = () => {
  const [ytDistractMode, setYtDistractMode] = useState(false);

  const enabledProjects = PORTFOLIO_DATA.projects.filter((p) => p.enabled);

  const githubHref =
    PORTFOLIO_DATA.socialLinks.find((s) => s.platform === "GitHub")?.href ??
    "https://github.com/manasdotio";

  const useFeaturedLayout = enabledProjects.length % 2 === 1;

  return (
    <section id="projects" className="portfolio-section" aria-label="Projects">
      <h2 className="section-title">Things I’ve built</h2>
      <div className={styles.projectsGrid}>
        {enabledProjects.map((project, index) => {
          const isYt = project.slug === "intentional-yt";
          const currentImg =
            isYt && ytDistractMode && project.altImage
              ? project.altImage
              : project.image;
          const isPreview = project.status === "In Progress";
          const demoLabel = isPreview ? "Preview" : isYt ? "Get extension" : "Try it";
          const isFeaturedCard = useFeaturedLayout && index === 0;

          return (
            <article
              aria-label={project.name}
              className={`${styles.projectCard} ${
                isFeaturedCard ? styles.projectCardFeatured : ""
              } group`}
              key={project.slug}
            >
              {/* Screenshot Banner */}
              <div
                className={`${styles.imageWrap} ${
                  isFeaturedCard ? styles.imageWrapFeatured : ""
                }`}
              >
                <Image
                  src={currentImg}
                  alt={isYt && ytDistractMode ? "YouTube before filtering recommendations" : project.name}
                  fill
                  sizes={
                    isFeaturedCard
                      ? "(max-width: 900px) 100vw, 680px"
                      : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  }
                  className={styles.projectImage}
                  {...(index === 0
                    ? { priority: true }
                    : { loading: "lazy" as const })}
                />
                <div className={styles.imageScrim} aria-hidden="true" />

                {/* Intentional YT Focus Toggle */}
                {isYt && project.altImage && (
                  <div className="absolute bottom-3 right-3 z-20">
                    <button
                      type="button"
                      aria-pressed={ytDistractMode}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const next = !ytDistractMode;
                        setYtDistractMode(next);
                        playToggleSound(!next);
                      }}
                      title="Compare before/after view"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 bg-[#101821]/95 px-3 py-1 text-sm text-white backdrop-blur-md transition-colors hover:border-white/30 cursor-pointer"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          ytDistractMode ? "bg-amber-400" : "bg-emerald-400"
                        }`}
                      />
                      <span>
                        {ytDistractMode ? "Show focused view" : "Show original"}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className={styles.cardBody}>
                <p className={styles.projectType}>
                  {isYt ? "Browser extension" : project.status}
                </p>

                <Link
                  href={`/projects/${project.slug}`}
                  onClick={() => playClickSound()}
                  className={styles.titleLink}
                >
                  <h3 className={styles.projectName}>{project.name}</h3>
                </Link>

                <p className={styles.description}>{project.description}</p>

                {/* Tags */}
                <div className={styles.tagsRow}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tagPill}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className={styles.linksRow}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className={styles.caseStudyLink}
                    aria-label={`Case study for ${project.name}`}
                    onClick={() => playClickSound()}
                  >
                    <span>Case study</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1 inline-block">
                      →
                    </span>
                  </Link>
                  {project.liveUrl && project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      aria-label={`${demoLabel} — ${project.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionLink}
                      onClick={() => playClickSound()}
                    >
                      {demoLabel} ↗
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    aria-label={`Code for ${project.name} on GitHub`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionLink}
                    onClick={() => playClickSound()}
                  >
                    Code ↗
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.footerNote}>
        <span>More experiments and side projects</span>
        <a
          href={githubHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
          onClick={() => playClickSound()}
        >
          Find me on GitHub ↗
        </a>
      </div>
    </section>
  );
};

export default Projects;
