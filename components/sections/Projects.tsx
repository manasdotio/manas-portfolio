"use client";

import { useMemo, useState } from "react";
import LatestPush from "../ui/LatestPush";
import Link from "next/link";
import Image from "next/image";
import styles from "./Projects.module.css";
import { playClickSound, playToggleSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import { doesProjectMatchTech, useTechFilter } from "../ui/stackFilter";

const Projects = () => {
  const [ytDistractMode, setYtDistractMode] = useState(false);
  const { selectedTech, setTechFilter } = useTechFilter();

  const enabledProjects = PORTFOLIO_DATA.projects.filter((p) => p.enabled);

  const githubHref =
    PORTFOLIO_DATA.socialLinks.find((s) => s.platform === "GitHub")?.href ??
    "https://github.com/manasdotio";

  const filterChips = useMemo(() => {
    return PORTFOLIO_DATA.skills
      .filter((s) => s.enabled)
      .map((s) => s.name)
      .filter((name) =>
        enabledProjects.some((project) => doesProjectMatchTech(project.tags, name))
      );
  }, [enabledProjects]);

  const filteredProjects = useMemo(() => {
    if (!selectedTech) return enabledProjects;
    return enabledProjects.filter((project) =>
      doesProjectMatchTech(project.tags, selectedTech)
    );
  }, [enabledProjects, selectedTech]);

  const useFeaturedLayout =
    filteredProjects.length === 1 || filteredProjects.length % 2 === 1;

  return (
    <section id="projects" className={styles.section} aria-label="Selected works">
      <div className={styles.headingWrapper}>
        <h2 className={styles.headingTitle}>Selected work</h2>
        <select
          aria-label="Filter projects by technology"
          value={selectedTech ?? ""}
          onChange={(event) => setTechFilter(event.target.value || null)}
          className={styles.filter}
        >
          <option value="">All technologies</option>
          {filterChips.map((chip) => <option key={chip}>{chip}</option>)}
        </select>
      </div>

      <div className={styles.projectsGrid}>
        {filteredProjects.map((project, index) => {
          const isYt = project.slug === "intentional-yt";
          const currentImg =
            isYt && ytDistractMode && project.altImage
              ? project.altImage
              : project.image;
          const isLive = project.status === "Live";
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
                  alt={project.name}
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
                      className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#07080b]/90 px-2.5 py-1 text-[10px] font-mono text-zinc-200 backdrop-blur-md transition-colors hover:border-white/30 cursor-pointer"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          ytDistractMode ? "bg-amber-400" : "bg-emerald-400"
                        }`}
                      />
                      <span>
                        {ytDistractMode ? "Original YouTube" : "15-Video Cap"}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className={styles.cardBody}>
                <div className={styles.metaRow}>
                  <span className={styles.indexText}>
                    0{index + 1} · {project.year}
                    {isYt ? " · Chrome · Firefox · Edge" : ""}
                  </span>
                  <span className={styles.statusBadge}>
                    <span
                      className={
                        isLive ? styles.statusDot : styles.statusDotProgress
                      }
                    />
                    {project.status}
                  </span>
                </div>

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
                    <span>Case Study</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1 inline-block">
                      →
                    </span>
                  </Link>
                  {project.liveUrl && project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionLink}
                      onClick={() => playClickSound()}
                    >
                      Live ↗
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
        <LatestPush />
        <a
          href={githubHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
          onClick={() => playClickSound()}
        >
          GitHub ↗
        </a>
      </div>
    </section>
  );
};

export default Projects;
