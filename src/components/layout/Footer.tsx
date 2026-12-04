import Image from "next/image";
import { site } from "@/content/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap pad ${styles.inner}`}>
        <Image
          src="/images/footer-wordmark.png"
          alt="The Unionville Luxury Condominium"
          width={750}
          height={191}
          className={styles.wordmark}
        />
        <div className={styles.disclaimer}>
          {site.disclaimer.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </footer>
  );
}
