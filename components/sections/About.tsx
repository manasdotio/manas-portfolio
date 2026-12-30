import Image from "next/image";
import styles from "./About.module.css";
import { PORTFOLIO_DATA } from "../../data/portfolio";

export default function About() {
  const { personal, currentFocus } = PORTFOLIO_DATA;

  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading">
      <div className={styles.heading}>
        <Image src="/assets/avatar.webp" width={66} height={66} alt="" />
        <h2 id="about-heading">About me</h2>
      </div>
      <div className={styles.content}>
        <div className={styles.bio}>
          <p>
            I’m Manas, a self-taught developer from <strong>{personal.city}, {personal.country}</strong>. I started with HTML and CSS in 2022. Three years later, I was building a desktop inside a browser tab.
          </p>
          <p>
            I like working out what should happen between two actions. If you create a file in the terminal, it should appear in the file explorer straight away. Getting those two windows to agree taught me how to share state across apps.
          </p>
        </div>
        <div className={styles.focus}>
          <h3>Current focus</h3>
          <dl>
            {currentFocus.map(({ label, text }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
