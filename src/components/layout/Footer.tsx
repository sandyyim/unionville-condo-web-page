import { site } from "@/content/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap pad ${styles.inner}`}>
        <div>
          <p className={styles.brand}>{site.name}</p>
          <p className={styles.contact}>{site.contact.address}</p>
        </div>
        <div className={styles.disclaimer}>
          {site.disclaimer.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </footer>
  );
}
