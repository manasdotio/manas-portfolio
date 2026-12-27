"use client";

import Link from "next/link";
import styles from "./Contact.module.css";
import QuickContactForm from "./QuickContactForm";
import { playClickSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const SOCIAL_ROW_LINKS = PORTFOLIO_DATA.socialLinks.filter(
  (item) => item.platform !== "Email"
);

const Contact = () => {
  const { email, resumeUrl } = PORTFOLIO_DATA.personal;

  return (
    <section id="contact" className={styles.section} aria-label="Contact and inquiries">
      <div className={styles.layoutGrid}>
        {/* Left Column: Editorial Invite & Direct Channels */}
        <div className={styles.infoCol}>
          <div className={styles.headingWrapper}>
            <div className={styles.kicker}>
              <span className={styles.kickerIndex}>04</span>
              <span className={styles.kickerDivider} aria-hidden="true">/</span>
              <span>Contact</span>
            </div>
            <h2 className={styles.headingTitle}>
              Let&apos;s Work Together.
            </h2>
            <p className={styles.headingSubtitle}>
              Have an engineering challenge, a product idea, or an open fullstack role? Reach out directly or send a note here.
            </p>
          </div>

          <div className={styles.directEmailCard}>
            <span className={styles.emailLabel}>Direct Email</span>
            <a
              href={`mailto:${email}`}
              className={styles.emailValue}
              onClick={() => playClickSound()}
            >
              {email} ↗
            </a>
          </div>

          <div className={styles.socialRow}>
            {SOCIAL_ROW_LINKS.map((item) => (
              <Link
                href={item.href}
                className={styles.socialLink}
                key={item.platform}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
              >
                {item.platform} ↗
              </Link>
            ))}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className={styles.socialLink}
            >
              Resume (PDF) ↗
            </a>
          </div>
        </div>

        {/* Right Column: Message Form */}
        <div className={styles.formCol}>
          <QuickContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
