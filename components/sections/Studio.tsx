"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import { SiReact, SiTypescript, SiNodedotjs, SiMongodb } from "../ui/techIcons";
import ThemeToggle from "../ui/ThemeToggle";
import CommandMenu from "../ui/CommandMenu";
import "./Studio.css";

const { personal, socialLinks } = PORTFOLIO_DATA;
const github = socialLinks.find((link) => link.platform === "GitHub")!;
const linkedin = socialLinks.find((link) => link.platform === "LinkedIn")!;
const projects = PORTFOLIO_DATA.projects.filter((project) => project.enabled);
const scenes: Record<string, { stack: string; content: ReactNode }> = {
  "operating-system": {
    stack: "React · Redux · Vite",
    content: (
      <>
        <b>~</b> $ open desktop
        <br />
        Welcome, Manas.
        <br />❯ <i className="caret" />
      </>
    ),
  },
  "intentional-yt": {
    stack: "JavaScript · WebExtensions",
    content: (
      <>
        <b>Focus mode</b> &nbsp; ● On
        <br />
        Hide Shorts &nbsp;&nbsp; ✓<br />
        Hide feed &nbsp;&nbsp;&nbsp;&nbsp; ✓
      </>
    ),
  },
  vividstream: {
    stack: "Node.js · Express · MongoDB",
    content: (
      <>
        <b>Now playing</b>
        <br />
        Sunset by the lake
        <br />▶ ━━━━━──── 04:21
      </>
    ),
  },
};

function Arrow() {
  return (
    <svg className="arrow" aria-hidden="true" viewBox="0 0 20 20">
      <path
        d="M4 16 16 4M5 4h11v11"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    </svg>
  );
}

function useLocalTime() {
  const [time, setTime] = useState("");
  const [period, setPeriod] = useState("morning");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: personal.timezone,
    });
    const hours = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: personal.timezone,
    });
    const tick = () => {
      const now = new Date();
      const hour = Number(hours.format(now));
      setTime(format.format(now));
      setPeriod(
        hour < 6 || hour >= 19
          ? "night"
          : hour < 10
            ? "morning"
            : hour < 17
              ? "day"
              : "evening",
      );
    };
    tick();
    const interval = setInterval(tick, 15000);
    return () => clearInterval(interval);
  }, []);
  return { time, period };
}

function Clock({ time }: { time: string }) {
  return (
    <span className="time">
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="8" />
        <path d="M10 5v5l3 2" />
      </svg>
      {time} · {personal.city}, IN
    </span>
  );
}

function Panel({ about, children }: { about?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    function sync() {
      const id = window.location.hash.slice(1);
      const show = about ? id === "about" || id === "stack" : id === "contact";
      if (show) {
        if (!dialog.open) dialog.showModal();
        const section = document.getElementById(id);
        dialog.scrollTop =
          id === "stack" && section ? section.offsetTop - 76 : 0;
      } else if (dialog.open) dialog.close();
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [about]);
  return (
    <dialog
      ref={ref}
      className="studio-panel"
      aria-label={about ? "About Manas and skills" : "Get in touch"}
      onClose={() => {
        if (
          ref.current?.contains(document.getElementById(location.hash.slice(1)))
        )
          history.replaceState(
            history.state,
            "",
            location.pathname + location.search,
          );
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const b = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < b.left ||
          event.clientX > b.right ||
          event.clientY < b.top ||
          event.clientY > b.bottom
        )
          event.currentTarget.close();
      }}
    >
      <div className="close-bar">
        {about ? (
          <div className="flex items-center gap-4">
            <Image
              src="/assets/avatar.webp"
              alt=""
              width={42}
              height={42}
              className="rounded-full"
              unoptimized
            />
            <a href="#about">About</a>
            <a href="#stack">Skills</a>
          </div>
        ) : (
          <span>{personal.name}</span>
        )}
        <button
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
      </div>
      {children}
    </dialog>
  );
}

export default function Studio({
  about,
  contact,
}: {
  about: ReactNode;
  contact: ReactNode;
}) {
  const { time, period } = useLocalTime();
  const hoverTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  const scene = scenes[project.slug];
  const href = "/projects/" + project.slug;
  return (
    <>
      <div className="studio">
        <div className="site">
          <header>
            <div className="brand">
              <svg
                viewBox="0 0 54 36"
                className="mark"
                aria-label="Manas"
                role="img"
              >
                <path
                  d="M0 31 12 5h8l.6 15L33 5h8L29 31h-7l6-13-11 13h-3l-.7-13-6 13ZM35 31 47 5h7L42 31Z"
                  fill="currentColor"
                />
              </svg>
              {personal.availableForWork && (
                <span className="status">
                  <i />
                  Open to work
                </span>
              )}
            </div>
            <nav aria-label="Main">
              <a href="#about">About</a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={personal.resumeUrl}
              >
                Résumé <Arrow />
              </a>
              <a href="#contact" className="hello">
                Contact
              </a>
              <a
                href={github.href}
                className="github"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span aria-hidden="true" className="github-icon" />
                GitHub
              </a>
            </nav>
          </header>
          <main id="main" tabIndex={-1}>
            <div className="copy">
              <div className="intro">
                <h1>
                  {personal.name}
                  <span>.</span>
                </h1>
                <p className="bio">
                  I’m a <strong>full-stack developer</strong> in {personal.city}
                  , {personal.country}. I built Intentional YT to make YouTube
                  easier to focus on.
                </p>
                <div className="profile-links">
                  <a
                    href="#stack"
                    aria-label="Skills — React, TypeScript, Node.js and MongoDB"
                  >
                    <span className="skill-icons" aria-hidden="true">
                      {[SiReact, SiTypescript, SiNodedotjs, SiMongodb].map(
                        (Icon, i) => (
                          <Icon key={i} size={19} />
                        ),
                      )}
                    </span>
                    Skills <Arrow />
                  </a>
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn <Arrow />
                  </a>
                </div>
              </div>
              <section
                className="work"
                id="projects"
                aria-label="Selected work"
              >
                <div className="label">
                  Selected work
                  <span>({String(projects.length).padStart(2, "0")})</span>
                </div>
                {projects.map((p, i) => (
                  <div
                    key={p.slug}
                    className={selected === i ? "row active" : "row"}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") {
                        hoverTimer.current = window.setTimeout(
                          () => setSelected(i),
                          90,
                        );
                      }
                    }}
                    onPointerLeave={() =>
                      window.clearTimeout(hoverTimer.current)
                    }
                    onFocus={() => setSelected(i)}
                  >
                    <button
                      type="button"
                      aria-pressed={selected === i}
                      onClick={() => setSelected(i)}
                    >
                      <span className="idx">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="project-title">
                        {p.name}
                        <span className="tech">
                          {scenes[p.slug]?.stack ??
                            p.tags.slice(0, 3).join(" · ")}
                        </span>
                      </span>
                    </button>
                    <div className="project-links">
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={"Code for " + p.name + " on GitHub"}
                      >
                        Code <Arrow />
                      </a>
                      {p.slug === "operating-system" && (
                        <Link href="/projects/operating-system#terminal">
                          Terminal <Arrow />
                        </Link>
                      )}
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={
                            (p.status === "In Progress"
                              ? "Preview "
                              : "Demo ") + p.name
                          }
                        >
                          {p.status === "In Progress" ? "Preview" : "Demo"}{" "}
                          <Arrow />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </section>
            </div>
            <section className="stage" aria-label="Project illustration">
              <div
                className="art"
                data-period={period}
                data-project={project.slug}
                onTouchStart={(event) => {
                  const point = event.touches[0];
                  swiped.current = false;
                  touchStart.current =
                    event.touches.length === 1
                      ? { x: point.clientX, y: point.clientY }
                      : null;
                }}
                onTouchEnd={(event) => {
                  if (!touchStart.current) return;
                  const dx =
                    event.changedTouches[0].clientX - touchStart.current.x;
                  const dy =
                    event.changedTouches[0].clientY - touchStart.current.y;
                  touchStart.current = null;
                  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                    swiped.current = true;
                    setSelected(
                      (index) =>
                        (index + (dx < 0 ? 1 : -1) + projects.length) %
                        projects.length,
                    );
                  }
                }}
              >
                <div className="stack" aria-hidden="true">
                  <div className="layer back" />
                  <div className="layer mid" />
                  <div className="layer front">
                    {projects.map((p, i) => (
                      <Image
                        key={p.slug}
                        src={
                          p.slug === "operating-system" && period !== "morning"
                            ? "/assets/desktop-" + period + ".png"
                            : scenes[p.slug]
                              ? "/assets/scene-" + p.slug + ".png"
                              : p.image
                        }
                        alt=""
                        unoptimized
                        width={384}
                        height={260}
                        loading="eager"
                        className={selected === i ? "visible-scene" : ""}
                      />
                    ))}
                    {project.slug === "operating-system" && (
                      <i className="clouds" />
                    )}
                  </div>
                  {scene && (
                    <div className="floating">
                      <div className="dots">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="terminal">{scene.content}</div>
                    </div>
                  )}
                  <svg
                    className="pointer"
                    viewBox="0 0 40 50"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 2v39h5v-5h5v-4h4v6h3v6h4v4h8v-4h4v-5h-4v-6h-3v-4h9v-5h-5v-4h-5v-4h-5v-4h-5V8h-5V4H7V2Z"
                      fill="#e7fff1"
                      stroke="#061920"
                      stroke-width="2.5"
                    />
                  </svg>
                </div>
                <Link
                  className="preview-link"
                  onClick={(e) => {
                    if (swiped.current && e.detail) {
                      e.preventDefault();
                      swiped.current = false;
                    }
                  }}
                  href={href}
                  aria-label={"View " + project.name + " case study"}
                />
              </div>
              <div className="caption">
                <div className="bars">
                  {projects.map((p, i) => (
                    <button
                      type="button"
                      aria-label={"Preview " + p.name}
                      aria-pressed={selected === i}
                      key={p.slug}
                      onClick={() => setSelected(i)}
                    />
                  ))}
                </div>
                <Link href={href} aria-live="polite">
                  {project.name} case study <Arrow />
                </Link>
              </div>
            </section>
          </main>
          <footer>
            <Clock time={time} />
            <div className="tools">
              <ThemeToggle />
              <div className="search">
                <CommandMenu />
              </div>
            </div>
            <div className="links">
              <a href={"mailto:" + personal.email}>
                {personal.email} <Arrow />
              </a>
            </div>
          </footer>
        </div>
      </div>
      <Panel about>{about}</Panel>
      <Panel>{contact}</Panel>
    </>
  );
}
