import styles from "./About.module.css";
import { PORTFOLIO_DATA } from "../../data/portfolio";

export default function About() {
  const timeline = PORTFOLIO_DATA.timeline.filter((item) => item.enabled);

  return (
    <section id="about" className={styles.section} aria-label="About Manas">
      <div className={styles.headingWrapper}>
        <span className={styles.kicker}>03 / About</span>
        <h2 className={styles.headingTitle}>A little about me.</h2>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.story}>
          <p>
            I like the part of a project where a small detail changes how the whole thing feels.
            Intentional YT pulled me into browser paint timing; the desktop app pulled me into
            window state and interaction. Those are the problems I enjoy working through.
          </p>
          <p>
            Away from code, I spend time with films, books about people, lifting, and music.
            I&apos;m based in Jaipur and have been teaching myself to build for the web since 2022.
          </p>
          <div className={styles.nowNote}>
            <span>Now</span>
            <p>Looking for a frontend or fullstack role, remote or in person.</p>
          </div>
        </div>

        <div className={styles.timeline}>
          <h3>Along the way</h3>
          <ol>
            {timeline.map((item) => (
              <li key={item.year}>
                <span className={styles.year}>{item.year}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
