"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import LatestPush from "../ui/LatestPush";
import { playClickSound, playToggleSound } from "../ui/sound";
import { doesProjectMatchTech, useTechFilter } from "../ui/stackFilter";
import styles from "./Projects.module.css";

const projects = PORTFOLIO_DATA.projects.filter((project) => project.enabled);
const technologies = PORTFOLIO_DATA.skills.filter(
  (skill) =>
    skill.enabled &&
    projects.some((project) => doesProjectMatchTech(project.tags, skill.name))
);
const github = PORTFOLIO_DATA.socialLinks.find((link) => link.platform === "GitHub");

export default function Projects() {
  const [showOriginal, setShowOriginal] = useState(false);
  const [screenshots, setScreenshots] = useState(false);
  const { selectedTech, setTechFilter } = useTechFilter();
  const visibleProjects = selectedTech
    ? projects.filter((project) => doesProjectMatchTech(project.tags, selectedTech))
    : projects;
  const previewSizes = visibleProjects.length >= 3
    ? "(max-width: 639px) 100vw, (max-width: 959px) 50vw, 358px"
    : "(max-width: 639px) 100vw, (max-width: 1248px) 50vw, 548px";

  return (
    <section id="projects" className={styles.section} aria-labelledby="work-title">
      <div className={styles.heading}>
        <h2 id="work-title">Selected work<sup aria-live="polite">({String(visibleProjects.length).padStart(2, "0")})</sup></h2>
        <div className={styles.controls}>
          <button
            type="button"
            role="switch"
            aria-checked={screenshots}
            onClick={() => {
              setScreenshots(!screenshots);
              setShowOriginal(false);
              playToggleSound(!screenshots);
            }}
          >
            <span className={styles.switch} />
            Screenshots
          </button>
          <label className={styles.filter}>
            <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" fill="none" aria-hidden="true">
              <path d="M2 7h4m5 0h11M2 17h11m5 0h4" />
              <circle cx="8.5" cy="7" r="2.5" />
              <circle cx="15.5" cy="17" r="2.5" />
            </svg>
            <select
              aria-label="Filter projects by technology"
              value={selectedTech ?? ""}
              onChange={(event) => setTechFilter(event.target.value || null)}
            >
              <option value="">All technologies</option>
              {technologies.map(({ name }) => <option key={name}>{name}</option>)}
            </select>
            <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
              <path d="m5 9 7 7 7-7" />
            </svg>
          </label>
        </div>
      </div>

      <div className={styles.grid}>
        {visibleProjects.map((project) => (
          <article className={styles.project} key={project.slug} aria-label={project.name}>
            {!screenshots && project.cover ? (
              <div className={`${styles.preview} ${styles.cover}`} style={{ backgroundColor: project.cover.color }}>
                <Image src={project.cover.src} alt="" fill unoptimized loading="eager" />
              </div>
            ) : (
              <div className={styles.preview}>
                <Image
                  src={showOriginal && project.altImage ? project.altImage : project.image}
                  alt={
                    project.altImage
                      ? (showOriginal ? "Original YouTube feed" : "YouTube with a 15-video cap")
                      : `${project.name} preview`
                  }
                  fill
                  sizes={previewSizes}
                />
                {project.altImage && (
                  <button
                    type="button"
                    className={styles.compare}
                    onClick={() => {
                      setShowOriginal(!showOriginal);
                      playToggleSound(showOriginal);
                    }}
                  >
                    {showOriginal ? "Show 15-video cap" : "Show original"}
                  </button>
                )}
              </div>
            )}

            <h3>
              <Link
                href={`/projects/${project.slug}`}
                className={styles.caseStudy}
                onClick={playClickSound}
              >
                {project.name}
                <span className="sr-only"> case study</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </h3>
            <p className={styles.summary}>{project.summary}</p>
            <div className={styles.links}>
              {project.liveUrl && project.liveUrl !== "#" ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" onClick={playClickSound}>
                  Live site <span aria-hidden="true">&#8599;</span>
                </a>
              ) : (
                <span>{project.status}</span>
              )}
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" onClick={playClickSound}>
                Source <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.footer}>
        <LatestPush />
        {github && (
          <a href={github.href} target="_blank" rel="noopener noreferrer" onClick={playClickSound}>
            More on GitHub <span aria-hidden="true">&#8599;</span>
          </a>
        )}
      </div>
    </section>
  );
}
