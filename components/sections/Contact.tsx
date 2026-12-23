"use client";

import CopyEmailButton from "../ui/CopyEmailButton";
import LocalTime from "../ui/LocalTime";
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
    <section id="contact" className="portfolio-section" aria-label="Contact and inquiries">
      <div className={styles.layoutGrid}>
        {/* Left Column: Editorial Invite & Direct Channels */}
        <div className={styles.infoCol}>
          <div>
            <h2 className="section-title">Let’s talk</h2>
            <p className={styles.headingSubtitle}>
              Want to work together or ask how I built something? Send me a note. A couple of lines is plenty.
            </p>
          </div>

          <div className={styles.directEmailCard}>
            <a
              href={`mailto:${email}`}
              className={styles.emailValue}
              onClick={() => playClickSound()}
            >
              {email} ↗
            </a>
            <CopyEmailButton email={email} />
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
              Résumé (PDF) ↗
            </a>
          </div>
          <LocalTime />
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
