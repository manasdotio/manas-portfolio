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
            <svg width="142" height="72" viewBox="0 0 142 72" fill="none" stroke="var(--color-accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" aria-hidden="true">
              <path strokeDasharray="4 5" d="M3 58q38 15 49-12C62 18 12 36 39 53q20 12 48-15"/>
              <path d="m77 24 60-20-22 53-13-19-13 6 4-14zM93 30l44-26-35 34m-13 6 48-40" />
            </svg>
            <h2 className={styles.headingTitle}>
              Let’s work <em>together.</em>
            </h2>
            <p className={styles.headingSubtitle}>
              I’m open to full-time roles and freelance projects. Tell me a little about what you’re building.
            </p>
          </div>

          <div>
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
