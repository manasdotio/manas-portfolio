"use client";

import Link from "next/link";
import styles from "./Contact.module.css";
import { SOCIAL_LINKS } from "../data/links";
import QuickContactForm from "./QuickContactForm";
import { playClickSound } from "../ui/sound";

const SOCIAL_ROW_LINKS = SOCIAL_LINKS.filter((item) => item.platform !== "Email");

const Contact = () => {
  return (
    <section id="contact" className={styles.section} aria-label="Contact and inquiries">
      <div className={styles.headingWrapper}>
        <div className={styles.kicker}>
          <span className={styles.kickerLine} />
          <span>// 04 — INITIATE CONVERSATION</span>
        </div>
        <h2 className={styles.headingTitle}>
          Let&apos;s Build Something Exceptional.
        </h2>
        <p className={styles.headingSubtitle}>
          Have an engineering challenge, an ambitious product, or an open fullstack role? Send a message directly or reach out via email.
        </p>
      </div>

      <div className={styles.contentWrap}>
        {/* Direct Email Card */}
        <div className={styles.directEmailCard}>
          <span className={styles.emailLabel}>Direct Inquiries</span>
          <a
            href="mailto:manasdotio@gmail.com"
            className={styles.emailValue}
            onClick={() => playClickSound()}
          >
            manasdotio@gmail.com ↗
          </a>
        </div>

        {/* Message Form */}
        <div className="w-full">
          <QuickContactForm />
        </div>

        {/* Understated Social Links Row */}
        <div className={styles.socialRow}>
          <span className="text-zinc-500">// Connect across the web:</span>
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
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound()}
            className={styles.socialLink}
          >
            Resume (PDF) ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
