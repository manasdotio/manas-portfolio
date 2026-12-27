"use client";

import styles from "./About.module.css";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const About = () => {
  const metrics = PORTFOLIO_DATA.metrics.filter((m) => m.enabled);
  const timeline = PORTFOLIO_DATA.timeline.filter((t) => t.enabled);
  const currentFocus = PORTFOLIO_DATA.currentFocus;
  const currentYear = timeline[0]?.year ?? new Date().getFullYear();

  return (
    <section id="about" className={styles.section} aria-label="About and journey">
      <div className={styles.headingWrapper}>
        <div className={styles.kicker}>
          <span className={styles.kickerIndex}>03</span>
          <span className={styles.kickerDivider} aria-hidden="true">/</span>
          <span>Trajectory</span>
        </div>
        <h2 className={styles.headingTitle}>
          Grounded in Execution.
        </h2>
        <p className={styles.headingSubtitle}>
          Self-taught since 2022. I learn by architecting complete systems end-to-end, debugging edge cases, and shipping code people actually use.
        </p>
      </div>

      <div className={styles.contentGrid}>
        {/* Left Column: Narrative, Metrics & Current Focus */}
        <div className={styles.leftCol}>
          <div className={styles.bioText}>
            <p>
              I build web software with an emphasis on <strong>quiet ergonomics</strong>, strict typing, and resilient backend architecture. Over the past four years, I moved from foundational JavaScript to shipping full-stack platforms, browser simulation environments, and zero-telemetry extensions.
            </p>
            <p>
              I prefer web standards and straightforward architecture over bloated abstractions—whether that means GPU-composited drag interactions at 60 FPS or single-roundtrip MongoDB aggregation pipelines.
            </p>
            <p>
              Based in <strong>{PORTFOLIO_DATA.personal.city}, {PORTFOLIO_DATA.personal.country}</strong>, looking for full-time engineering roles and meaningful product work.
            </p>
          </div>

          {/* Hairline-divided Key Metrics */}
          <div className={styles.metricsStrip}>
            {metrics.map((m) => (
              <div className={styles.metricItem} key={m.label}>
                <p className={styles.metricValue}>{m.value}</p>
                <p className={styles.metricLabel}>{m.label}</p>
              </div>
            ))}
          </div>

          {/* Restrained Focus Panel */}
          <div className={styles.nowCard}>
            <div className={styles.nowHeader}>
              <span className={styles.nowTitle}>Current Focus · {currentYear}</span>
            </div>
            <ul className={styles.nowList}>
              {currentFocus.map((item) => (
                <li key={item.label}>
                  <span className={styles.nowLabel}>{item.label}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Timeline */}
        <div className={styles.rightCol}>
          <p className={styles.timelineHeading}>Progression Timeline</p>
          <div className={styles.timelineList}>
            {timeline.map((item, index) => (
              <div
                key={item.year}
                className={`${styles.timelineItem} ${index === 0 ? styles.timelineItemActive : ""}`}
              >
                <span className={styles.timelineDot} aria-hidden="true" />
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
