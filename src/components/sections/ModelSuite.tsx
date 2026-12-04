"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { suiteGroups, type CollectionSlide } from "@/content/modelSuite";
import { Button } from "@/components/ui/Button";
import { Lightbox } from "@/components/ui/Lightbox";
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

const plans = suiteGroups.flatMap((group) => group.collections);

export function ModelSuite() {
  const [openPlan, setOpenPlan] = useState<CollectionSlide | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const overflow = track.scrollWidth - track.clientWidth;
      setCanPrev(track.scrollLeft > 4);
      setCanNext(track.scrollLeft + overflow > 4);
    };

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
  }, []);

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

  const count = plans.length;
  const countLabel = `${count} plan${count === 1 ? "" : "s"}`;

  return (
    <section id="collections" className="pad">
      <div className="wrap">
        <div className={styles.lead}>
          <SectionHead
            eyebrow="Townhome collection"
            title="Grand and Signature Plans"
            description={
              <>
                Two-storey townhomes from the Spring 2026 collection, starting
                at $1,072,990. Each plan has three bathrooms and a private
                patio.
                <br />
                Sizes and prices are subject to change.
              </>
            }
          />
        </div>
        <div className={styles.toolbar}>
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
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Townhome floor plans"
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
          {plans.map((home) => (
            <article key={home.id} data-card className={styles.card}>
              <div className={styles.photo}>
                <button
                  type="button"
                  className={styles.photoButton}
                  aria-label={`View ${home.name} floor plan, ${home.suites}`}
                  onClick={() => setOpenPlan(home)}
                >
                  <Image
                    src={home.image}
                    alt={home.imageAlt}
                    width={home.width}
                    height={home.height}
                    className={styles.image}
                    sizes="(min-width: 980px) 380px, 85vw"
                  />
                </button>
              </div>
              <div className={styles.copy}>
                <h3 className={styles.name}>{home.name}</h3>
                <dl className={styles.meta}>
                  <div>
                    <dt>Suites</dt>
                    <dd>{home.suites}</dd>
                  </div>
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
                    <dd>{home.outdoor}</dd>
                  </div>
                  <div>
                    <dt>Exposure</dt>
                    <dd>{home.exposure}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  className={styles.planLink}
                  onClick={() => setOpenPlan(home)}
                >
                  View floor plan
                </button>
              </div>
            </article>
          ))}
        </div>
        <Lightbox
          open={openPlan !== null}
          src={openPlan?.image ?? ""}
          alt={openPlan?.imageAlt ?? ""}
          onClose={() => setOpenPlan(null)}
        />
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
