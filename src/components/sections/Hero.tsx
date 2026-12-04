import Image from "next/image";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.media}>
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className={styles.image}
        />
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
