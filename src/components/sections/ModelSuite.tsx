"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import {
  suiteGroups,
  type SuiteGroupId,
} from "@/content/modelSuite";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./ModelSuite.module.css";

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

export function ModelSuite() {
  const [builderId, setBuilderId] = useState<SuiteGroupId>("one");
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const builder =
    suiteGroups.find((item) => item.id === builderId) ?? suiteGroups[0];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      setCanPrev(track.scrollLeft > 4);
      setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
    };

    track.scrollTo({ left: 0 });
    update();
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [builderId]);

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

  const count = builder.collections.length;
  const countLabel = `${count} plan${count === 1 ? "" : "s"}`;

  return (
    <section id="collections" className="pad">
      <div className="wrap">
        <SectionHead
          eyebrow="The suites"
          title="Plans by bedroom"
          description="Slide through one-, two- and three-bedroom suites. Sizes are placeholders and subject to change. Renderings are stand-ins until vendor art is available."
        />
        <div className={styles.toolbar}>
          <div role="tablist" aria-label="Suite types" className={styles.tabs}>
            {suiteGroups.map((item) => {
              const selected = item.id === builder.id;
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
                  onClick={() => setBuilderId(item.id)}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
          <div className={styles.controls}>
            <p className={styles.count}>{countLabel}</p>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Previous plan"
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
            >
              <Arrow direction="prev" />
            </button>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Next plan"
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
            >
              <Arrow direction="next" />
            </button>
          </div>
        </div>
        <p className={styles.note}>{builder.note}</p>
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${builder.id}`}
          aria-roledescription="carousel"
          aria-label={`${builder.name} plans`}
          tabIndex={0}
          ref={trackRef}
          className={styles.track}
          data-count={count}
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
          {builder.collections.map((home) => (
            <article key={home.id} data-card className={styles.card}>
              <div className={styles.photo}>
                <Image
                  src={home.image}
                  alt={home.imageAlt}
                  width={home.width}
                  height={home.height}
                  className={styles.image}
                  sizes="(min-width: 980px) 380px, 80vw"
                />
              </div>
              <div className={styles.copy}>
                <h3 className={styles.name}>{home.name}</h3>
                <dl className={styles.meta}>
                  <div>
                    <dt>Size</dt>
                    <dd>{home.size}</dd>
                  </div>
                  <div>
                    <dt>Layout</dt>
                    <dd>{home.layout}</dd>
                  </div>
                  <div>
                    <dt>Outdoor</dt>
                    <dd>{home.lot}</dd>
                  </div>
                </dl>
                <a href="#register" className={styles.planLink}>
                  View floor plans
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.strip}>
          <p>
            Register to receive suite news and upcoming release information.
          </p>
          <Button href="#register" variant="solid">
            Register
          </Button>
        </div>
      </div>
    </section>
  );
}
