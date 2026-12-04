"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { amenities } from "@/content/amenities";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Amenities.module.css";

function Arrow({ direction }: { direction: "prev" | "next" }) {
  const left = direction === "prev";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.arrowIcon}>
      <path
        d={left ? "M14.5 6.5 9 12l5.5 5.5" : "M9.5 6.5 15 12l-5.5 5.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Amenities() {
  const [levelId, setLevelId] = useState(amenities.levels[0].id);
  const [active, setActive] = useState<{ src: string; alt: string } | null>(
    null,
  );
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const level =
    amenities.levels.find((item) => item.id === levelId) ?? amenities.levels[0];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const remaining = track.scrollWidth - track.clientWidth - track.scrollLeft;
      setCanPrev(track.scrollLeft > 4);
      setCanNext(remaining > 4);
    };

    track.scrollLeft = 0;
    update();
    const frame = requestAnimationFrame(update);
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    for (const child of track.children) observer.observe(child);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [level.id]);

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-card]");
    if (!track || !card) return;
    const computed = getComputedStyle(track);
    const gap = Number.parseFloat(computed.columnGap || computed.gap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  }

  return (
    <section id="site-plan" className="pad" aria-label="Amenities">
      <div className="wrap">
        <SectionHead
          eyebrow={amenities.eyebrow}
          title={amenities.title}
          description={amenities.description}
        />
        <div className={styles.toolbar}>
          <div role="tablist" aria-label="Amenity levels" className={styles.tabs}>
            {amenities.levels.map((item) => {
              const selected = item.id === level.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  className={[styles.tab, selected ? styles.tabActive : ""]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => setLevelId(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className={styles.controls}>
            <p className={styles.count}>
              {level.items.length} {level.items.length === 1 ? "room" : "rooms"}
            </p>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Previous amenity"
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
            >
              <Arrow direction="prev" />
            </button>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Next amenity"
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
            >
              <Arrow direction="next" />
            </button>
          </div>
        </div>
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${level.id}`}
          ref={trackRef}
          className={styles.track}
          data-count={level.items.length}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label={`${level.label} amenities`}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              scrollByCard(1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              scrollByCard(-1);
            }
          }}
        >
          {level.items.map((item) => (
            <article key={item.id} data-card className={styles.card}>
              <button
                type="button"
                className={styles.photo}
                aria-label={`View ${item.name}`}
                onClick={() => setActive({ src: item.image, alt: item.alt })}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={1800}
                  height={1100}
                  className={styles.image}
                  sizes="(min-width: 860px) 380px, 85vw"
                />
              </button>
              <div className={styles.copy}>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.text}>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className={styles.note}>{amenities.note}</p>
      </div>
      <Lightbox
        open={active !== null}
        src={active?.src ?? ""}
        alt={active?.alt ?? ""}
        onClose={() => setActive(null)}
      />
    </section>
  );
}
