"use client";

import Image from "next/image";
import { useState } from "react";
import { images } from "@/content/images";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Gallery.module.css";

const lifeSlots = ["top", "rail", "lowerA", "lowerB"] as const;

export function Gallery() {
  const [active, setActive] = useState<{ src: string; alt: string } | null>(
    null,
  );

  return (
    <section id="gallery" className="pad sectionAlt">
      <div className="wrap">
        <SectionHead
          eyebrow="Gallery"
          title="Made for everyday living"
          description="A first look at the building, with Main Street, Toogood Pond and Unionville GO close by."
        />
        <div className={styles.grid}>
          {images.gallery.map((photo) => (
            <Reveal key={photo.src} className={styles.hero}>
              <button
                type="button"
                className={styles.thumb}
                onClick={() => setActive(photo)}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className={styles.image}
                />
                <span className={styles.caption}>{photo.caption}</span>
              </button>
            </Reveal>
          ))}
          {images.galleryLife.map((photo, index) => (
            <Reveal
              key={photo.src}
              className={styles[lifeSlots[index]]}
            >
              <button
                type="button"
                className={`${styles.thumb} ${styles.tile}`}
                aria-label={photo.caption}
                onClick={() => setActive(photo)}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className={styles.image}
                />
                <span className={styles.caption}>{photo.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {active ? (
        <Lightbox
          open
          src={active.src}
          alt={active.alt}
          onClose={() => setActive(null)}
        />
      ) : null}
    </section>
  );
}
