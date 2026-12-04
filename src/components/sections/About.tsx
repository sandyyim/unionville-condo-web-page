import Image from "next/image";
import { images } from "@/content/images";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={`pad ${styles.section}`}>
      <div className={`wrap ${styles.grid}`}>
        <Reveal>
          <SectionHead
            eyebrow="The building"
            title="Where you belong"
            description="Condominium residences in historic Unionville, a short walk from Main Street."
          />
          <p className={styles.body}>
            Unionville is a village first. This condominium is planned to sit
            inside that setting: suites from one to three bedrooms, shared
            amenity space, and Main Street, Toogood Pond and Unionville GO
            close by. Names, sizes and renderings on this page are placeholders
            until the vendor publishes final materials.
          </p>
        </Reveal>
        <Reveal className={styles.media}>
          <Image
            src={images.about.src}
            alt={images.about.alt}
            width={images.about.width}
            height={images.about.height}
            className={styles.image}
          />
        </Reveal>
      </div>
    </section>
  );
}
