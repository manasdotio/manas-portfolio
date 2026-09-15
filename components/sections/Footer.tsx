"use client";

import Link from "next/link";
import { SOCIAL_LINKS } from "../data/links";
import styles from "./Footer.module.css";
import { playClickSound } from "../ui/sound";

const Footer = () => {
  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <span className={styles.leftText}>
          Manas Singh · Portfolio 2026 · Jaipur, India
        </span>

        <div className={styles.rightRow}>
          <button onClick={scrollToTop} className={styles.backToTop}>
            ↑ Back to top
          </button>
          <span className="text-zinc-700">·</span>
          {SOCIAL_LINKS.filter(s => s.platform !== "Email").map((item) => (
            <Link
              key={item.platform}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              onClick={() => playClickSound()}
            >
              {item.platform}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
