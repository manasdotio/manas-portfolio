"use client";

import styles from "./About.module.css";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const About = () => {
  const metrics = PORTFOLIO_DATA.metrics.filter((m) => m.enabled);
  const timeline = PORTFOLIO_DATA.timeline.filter((t) => t.enabled);

  return (
    <section id="about" className={styles.section} aria-label="About and journey">
      <div className={styles.headingWrapper}>
        <div className={styles.kicker}>
          <span className={styles.kickerLine} />
          <span>// 03 — BACKGROUND &amp; TRAJECTORY</span>
        </div>
        <h2 className={styles.headingTitle}>
          Grounded in Engineering &amp; Execution.
        </h2>
        <p className={styles.headingSubtitle}>
          Self-taught since 2022. I learn by architecting real systems end-to-end, testing limits, and shipping code users depend on.
        </p>
      </div>

      <div className={styles.contentGrid}>
        {/* Left Column: Narrative & Metrics */}
        <div className={styles.leftCol}>
          <div className={styles.bioText}>
            <p>
              I build web software with a focus on <strong>tactile ergonomics</strong>, strict typing, and system resilience. Over the past four years, I transitioned from foundational JavaScript to architecting fullstack platforms, browser simulation environments, and zero-telemetry extensions.
            </p>
            <p>
              My approach avoids unnecessary dependencies: I favor foundational web standards, hardware-accelerated CSS transforms, and optimized database pipelines. When something is slow or broken, I dive into browser paint cycles or aggregation queries until it runs smoothly at 60 FPS.
            </p>
            <p>
              Currently based in <strong>Jaipur, India</strong>, actively interviewing for full-time engineering roles, and always shipping open-source experiments.
            </p>
          </div>

          {/* Key Metrics */}
          <div className={styles.metricsGrid}>
            {metrics.map((m) => (
              <div className={styles.metricItem} key={m.label}>
                <p className={styles.metricValue}>{m.value}</p>
                <p className={styles.metricLabel}>{m.label}</p>
              </div>
            ))}
          </div>

          {/* Now / Active Focus Card */}
          <div className={styles.nowCard}>
            <div className={styles.nowHeader}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className={styles.nowTitle}>Current Focus (2026)</span>
            </div>
            <ul className={styles.nowList}>
              <li>
                <span className={styles.nowLabel}>⚡ Building:</span>
                <span>Fullstack video streaming architecture &amp; distributed cache systems</span>
              </li>
              <li>
                <span className={styles.nowLabel}>📖 Deep Dive:</span>
                <span>High-performance database aggregation pipelines &amp; sub-pixel rendering</span>
              </li>
              <li>
                <span className={styles.nowLabel}>🎯 Status:</span>
                <span>Interviewing for fullstack / frontend engineering roles (remote or relocation)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Timeline */}
        <div className={styles.rightCol}>
          <p className={styles.timelineHeading}>// Progression Timeline</p>
          <div className={styles.timelineList}>
            {timeline.map((item, index) => (
              <div
                key={item.year}
                className={`${styles.timelineItem} ${index === 0 ? styles.timelineItemActive : ""}`}
              >
                <span className={styles.timelineDot} />
                <span className={styles.timelineYear}>{item.year}</span>
                <h4 className={styles.timelineTitle}>{item.title}</h4>
                <p className={styles.timelineDesc}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
