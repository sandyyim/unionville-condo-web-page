import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { HeroMedia } from "./HeroMedia";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.media}>
        <HeroMedia />
        <div className={styles.overlay} />
      </div>
      <div className={`wrap ${styles.content}`}>
        <div className={styles.badge}>
          <span className={styles.dot} aria-hidden />
          {site.phaseMessage}
        </div>
        <h1 className={styles.title}>{site.heroHeadline}</h1>
        <p className={styles.subhead}>{site.heroSubhead}</p>
        <p className={styles.price}>{site.heroNote}</p>
        <div className={styles.ctas}>
          <Button href="#register" variant="accent">
            {site.ctaPrimary}
          </Button>
          <Button href="#collections" variant="ghost">
            {site.ctaSecondary}
          </Button>
        </div>
      </div>
    </section>
  );
}
