"use client";

import Image from "next/image";
import { playClickSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import styles from "./Hero.module.css";

export default function Hero() {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroGrid}>
        <div className={styles.copy}>
          <p className={styles.kicker}>Hello from Jaipur <span aria-hidden="true">↗</span></p>
          <h1 id="hero-title" className={styles.name}>Manas <em>Singh.</em></h1>
          <p className={styles.role}>Fullstack developer <span aria-hidden="true">/</span> Independent builder</p>

          <p className={styles.intro}>
            I build browser tools and web apps, from an extension that clears the YouTube feed to a desktop that lives in a tab.
          </p>
          <p className={styles.personalLine}>I care about the small details that change how the whole thing feels.</p>

          <div className={styles.links}>
            <a href="#projects" onClick={() => playClickSound()}>Selected work <span aria-hidden="true">↗</span></a>
            <a href={`mailto:${personal.email}`} onClick={() => playClickSound()}>Email me <span aria-hidden="true">↗</span></a>
            <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" onClick={() => playClickSound()}>Résumé <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <figure className={styles.artwork}>
          <div className={styles.artworkFrame}>
            <Image
              src="/assets/quiet-study.webp"
              alt="Abstract layers of dark paper opening into a quiet, warm space"
              fill
              priority
              sizes="(max-width: 760px) 80vw, 370px"
              className={styles.artworkImage}
            />
          </div>
          <figcaption className={styles.caption}><span>A STUDY IN QUIET</span><span>2026</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
