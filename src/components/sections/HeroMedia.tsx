"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { images } from "@/content/images";
import styles from "./Hero.module.css";

function subscribe(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersStill() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroMedia() {
  const still = useSyncExternalStore(subscribe, prefersStill, () => false);

  if (still) {
    return (
      <Image
        src={images.hero.src}
        alt={images.hero.alt}
        fill
        priority
        sizes="100vw"
        className={styles.image}
      />
    );
  }

  return (
    <video
      className={styles.video}
      autoPlay
      muted
      loop
      playsInline
      poster={images.hero.src}
      aria-label={images.hero.alt}
    >
      <source src={images.hero.video} type="video/mp4" />
    </video>
  );
}
