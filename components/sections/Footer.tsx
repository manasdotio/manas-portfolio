"use client";

import CommandMenu from "../ui/CommandMenu";
import Link from "next/link";
import styles from "./Footer.module.css";
import { playClickSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const Footer = ({ showSearch = true }: { showSearch?: boolean }) => {
  const { name, city, country } = PORTFOLIO_DATA.personal;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0 });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <span className={styles.leftText}>
          {name} — {city}, {country} · {currentYear}
        </span>

        <div className={styles.rightRow}>
          {PORTFOLIO_DATA.socialLinks
            .filter((s) => s.platform !== "Email")
            .map((item) => (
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
          {showSearch && <CommandMenu />}
          <span className={styles.divider} aria-hidden="true">·</span>
          <button type="button" onClick={scrollToTop} className={styles.backToTop}>
            Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
