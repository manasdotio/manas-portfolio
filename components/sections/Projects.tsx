"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Projects.module.css";
import { SOCIAL_LINKS } from "../data/links";
import { playClickSound, playToggleSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const GITHUB_HREF = SOCIAL_LINKS.find((s) => s.platform === "GitHub")?.href ?? "https://github.com/manasdotio";

const Projects = () => {
  const [ytDistractMode, setYtDistractMode] = useState(false);
  const projects = PORTFOLIO_DATA.projects.filter((p) => p.enabled);

  return (
    <section id="projects" className={styles.section} aria-label="Selected works">
      <div className={styles.headingWrapper}>
        <div className={styles.kicker}>
          <span className={styles.kickerLine} />
          <span>// 01 — SELECTED WORKS</span>
        </div>
        <h2 className={styles.headingTitle}>
          Featured Projects &amp; Systems.
        </h2>
        <p className={styles.headingSubtitle}>
          A curated collection of production web applications, desktop simulations, and performance-first browser extensions.
        </p>
      </div>

      <div className={styles.projectsGrid}>
        {projects.map((project, index) => {
          const isYt = project.name === "Intentional YT";
          const currentImg = isYt && ytDistractMode && project.altImage ? project.altImage : project.image;
          const isLive = project.status === "Live";

          return (
            <article
              aria-label={project.name}
              className={`${styles.projectCard} group`}
              key={project.slug}
            >
              {/* Screenshot Banner */}
              <div className={styles.imageWrap}>
                <Image
                  src={currentImg}
                  alt={project.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className={styles.projectImage}
                  {...(index === 0 ? { priority: true } : { loading: "lazy" as const })}
                />

                {/* Intentional YT Focus Toggle (kept clean & minimal) */}
                {isYt && project.altImage && (
                  <div className="absolute top-3.5 right-3.5 z-20">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const next = !ytDistractMode;
                        setYtDistractMode(next);
                        playToggleSound(!next);
                      }}
                      title="Toggle YouTube view"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/80 px-3 py-1 text-[10px] font-mono text-white backdrop-blur-md transition-colors hover:border-white/30 cursor-pointer shadow-lg"
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${ytDistractMode ? "bg-amber-400" : "bg-emerald-400"}`} />
                      <span>{ytDistractMode ? "Cluttered Feed" : "Distraction-Free"}</span>
                    </button>
                  </div>
                )}
              </div>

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
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-1 text-[10px] font-mono text-orange-300 w-fit">
                    <span>🦊 Mozilla AMO Verified</span>
                    <span className="text-orange-500/50">·</span>
                    <span>Zero Telemetry</span>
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
        <span>// Exploring open source repositories</span>
        <a
          href={GITHUB_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
          onClick={() => playClickSound()}
        >
          View all repositories on GitHub ↗
        </a>
      </div>
    </section>
  );
};

export default Projects;
