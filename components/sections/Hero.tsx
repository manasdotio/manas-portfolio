"use client";

import Image from "next/image";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import { playClickSound } from "../ui/sound";
import styles from "./Hero.module.css";

export default function Hero() {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section className={styles.hero} aria-labelledby="intro">
      <div className={styles.location}>
        {personal.availableForWork && (
          <>
            <span className={styles.dot} aria-hidden="true" />
            Open to work
            <span aria-hidden="true">·</span>
          </>
        )}
        {personal.city}, {personal.country}
      </div>

      <div className={styles.intro}>
        <h1 id="intro">
          Hi, I’m <em>{personal.name.split(" ")[0]}.</em>
        </h1>
        <p>{personal.bioShort}</p>
        <div className={styles.actions}>
          <a href="#projects" onClick={() => playClickSound()}>
            See my work <span aria-hidden="true">↓</span>
          </a>
          <a href="#contact" onClick={() => playClickSound()}>
            Say hello <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className={styles.portrait}>
        <Image
          src="/assets/avatar.webp"
          alt={`Illustrated avatar of ${personal.name}`}
          width={1024}
          height={1024}
          unoptimized
          priority
        />
        <svg viewBox="0 0 62 62" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
          <path d="M6 24 Q18 25 28 32 M21 6 L37 23 M48 2 L49 17" />
        </svg>
      </div>
    </section>
  );
}
