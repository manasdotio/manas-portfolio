"use client";

import styles from "./Contact.module.css";
import QuickContactForm from "./QuickContactForm";
import { playClickSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

export default function Contact() {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section id="contact" className={styles.section} aria-label="Contact">
      <div className={styles.headingWrapper}>
        <span className={styles.kicker}>04 / Contact</span>
        <h2 className={styles.headingTitle}>Have something worth making?</h2>
        <p className={styles.headingSubtitle}>
          For a project, a role, or a good problem to solve together.
        </p>
      </div>

      <div className={styles.contentWrap}>
        <div className={styles.directContact}>
          <span className={styles.emailLabel}>Write directly</span>
          <a href={`mailto:${personal.email}`} onClick={() => playClickSound()} className={styles.emailValue}>
            {personal.email} ↗
          </a>
          <p>Based in Jaipur. Open to remote work or relocation.</p>
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound()}
            className={styles.resumeLink}
          >
            View résumé (PDF) ↗
          </a>
        </div>

        <QuickContactForm />
      </div>
    </section>
  );
}
