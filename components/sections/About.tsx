import LatestPush from "../ui/LatestPush";
import styles from "./About.module.css";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const About = () => {
  const timeline = PORTFOLIO_DATA.timeline.filter((t) => t.enabled);
  const currentFocus = PORTFOLIO_DATA.currentFocus;
  const currentYear = timeline[0]?.year ?? new Date().getFullYear();

  return (
    <section id="about" className="portfolio-section" aria-label="About and journey">
      <h2 className="section-title">A little about me</h2>
      <div className={styles.contentGrid}>
        <div className={styles.leftCol}>
          <div className={styles.bioText}>
            <p>
              I’m a self-taught developer based in <strong>{PORTFOLIO_DATA.personal.city}, {PORTFOLIO_DATA.personal.country}</strong>.
              I started learning JavaScript in 2022. One of my favorite ways to learn is to pick something I use every day and see if I can build it myself.
            </p>
            <p>
              For Browser OS, that meant figuring out how a file created in the terminal could appear instantly in File Explorer. For Intentional YT, it meant hiding recommendations before they could catch my eye.
            </p>
          </div>

          <div className={styles.nowCard}>
            <div className={styles.nowHeader}>
              <span className={styles.nowTitle}>What I’m up to · {currentYear}</span>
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
          <LatestPush />
        </div>

        <div className={styles.rightCol}>
          <h3 className={styles.timelineHeading}>How I got here</h3>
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
