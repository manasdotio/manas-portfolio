"use client";

import { useState } from "react";
import LocalTime from "../ui/LocalTime";
import DesktopSketch from "../ui/DesktopSketch";
import { playClickSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import styles from "./Hero.module.css";

const socialIcons = {
  GitHub: <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.26.79-.56v-2.2c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.39.97.1-.76.41-1.27.74-1.56-2.57-.29-5.29-1.29-5.29-5.74 0-1.27.46-2.3 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11.08 11.08 0 0 1 5.81 0c2.21-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.08.75.82 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.15v3.24c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />,
  LinkedIn: <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm1.4 8.5v10h3.2v-10ZM6 4a1.85 1.85 0 1 0 0 3.7A1.85 1.85 0 0 0 6 4Zm4 5.5v10h3.2v-5c0-2.9 3.6-3.2 3.6-.1v5.1H20v-6.1c0-5-5.2-5-6.8-2.5V9.5Z" />,
  X: <path fillRule="evenodd" d="M1 2h6.8l5.7 7.6L20 2h2.5l-7.8 9.1L23 22h-6.8l-6.1-8.1L3.2 22H.7l8.2-9.6Zm3.6 1.8 12.5 16.4h2.3L6.9 3.8Z" />,
};

export default function Hero() {
  const { personal, socialLinks } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [first, last] = personal.name.split(" ");

  async function copyEmail() {
    playClickSound();
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:" + personal.email;
    }
  }

  return (
    <section className={styles.hero} aria-labelledby="name">
      <div className={styles.intro}>
        <div className={styles.details}>
          {personal.availableForWork && (
            <a href="#contact">
              <span className={styles.status} />
              Available for work
            </a>
          )}
          <LocalTime />
        </div>
        <h1 id="name" className={styles.name}>
          {first} <em>{last}<span>.</span>
            <svg viewBox="0 0 260 24" fill="currentColor" aria-hidden="true">
              <path d="M2 18C49 5 184 -7 256 10Q260 13 254 13C175 4 78 12 5 22Q-1 23 2 18Z"/>
              <path d="M49 23Q132 8 226 15Q139 13 49 23Z"/>
            </svg>
          </em>
        </h1>
        <p className={styles.bio}>
          I’m a <strong>full-stack developer</strong> building browser extensions, web apps, and the APIs behind them.
        </p>
        <div className={styles.actions}>
          <a href="#projects" onClick={playClickSound}>
            View work
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v17m-7-7 7 7 7-7" />
            </svg>
          </a>
          <button type="button" onClick={copyEmail} aria-label={"Copy " + personal.email} title={personal.email}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              {copied ? <path d="m4 12 5 5L20 6" /> : <>
                <rect x="8" y="8" width="13" height="13" rx="3" />
                <path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
              </>}
            </svg>
            <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
          </button>
          <div className={styles.socials}>
            {socialLinks.map(({ platform, href }) => platform !== "Email" && (
              <a key={platform} href={href} aria-label={platform} title={platform} target="_blank" rel="noopener noreferrer" onClick={playClickSound}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{socialIcons[platform]}</svg>
              </a>
            ))}
          </div>
        </div>
      </div>
      <DesktopSketch />
    </section>
  );
}
