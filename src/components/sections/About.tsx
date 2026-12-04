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
            title="Where You Belong"
            description="Inspired by classical Italian architecture, the Unionville Condominium blends history with modern design and brings a timeless landmark to the Angus Glen Community."
          />
          <p className={styles.body}>
            A two-storey grand lobby inspired by a hotel, 
            coupled with a Fireplace Lounge detailed for a custom home, 
            adds the final layer to the architectural vocabulary of Unionville. 
            Bold, contemporary, yet luxurious and functional, this stands as the modern landmark that the residents truly deserve.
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
