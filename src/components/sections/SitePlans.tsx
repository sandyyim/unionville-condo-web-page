"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { sitePlans, type SitePlan } from "@/content/sitePlans";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./SitePlans.module.css";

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

export function SitePlans() {
  const plans = sitePlans.plans;
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState<SitePlan | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const baseId = useId();
  const plan = plans[index] ?? plans[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (zoomed && !dialog.open) dialog.showModal();
    if (!zoomed && dialog.open) dialog.close();
  }, [zoomed]);

  function go(next: number) {
    const count = plans.length;
    setIndex((next + count) % count);
  }

  return (
    <section id="site-plan" className="pad">
      <div className="wrap">
        <SectionHead
          eyebrow={sitePlans.eyebrow}
          title={sitePlans.title}
          description={sitePlans.description}
        />
        <div className={styles.toolbar}>
          <div role="tablist" aria-label="Floor plates" className={styles.tabs}>
            {plans.map((item, itemIndex) => {
              const selected = item.id === plan.id;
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
                  onClick={() => setIndex(itemIndex)}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
          <div className={styles.controls}>
            <p className={styles.count}>
              {index + 1} / {plans.length}
            </p>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Previous floor plate"
              onClick={() => go(index - 1)}
            >
              <Arrow direction="prev" />
            </button>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Next floor plate"
              onClick={() => go(index + 1)}
            >
              <Arrow direction="next" />
            </button>
          </div>
        </div>
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${plan.id}`}
          className={styles.viewport}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              go(index + 1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              go(index - 1);
            }
          }}
        >
          <div
            className={styles.track}
            style={{ "--index": index } as CSSProperties}
          >
            {plans.map((item) => {
              const current = item.id === plan.id;
              return (
                <div
                  key={item.id}
                  className={styles.slide}
                  aria-hidden={!current}
                  inert={!current}
                >
                  {item.gated ? (
                    <div className={`${styles.frame} ${styles.gated}`}>
                      <Image
                        src={item.image}
                        alt=""
                        width={item.width}
                        height={item.height}
                        sizes="(min-width: 1240px) 1200px, 100vw"
                        className={styles.image}
                      />
                      <div className={styles.gate}>
                        <p className={styles.gateMessage}>{item.gated.message}</p>
                        <Button href={item.gated.href} variant="solid">
                          {item.gated.cta}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className={styles.frame}
                      onClick={() => setZoomed(item)}
                      aria-label={`View the ${item.name} floor plate larger`}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        sizes="(min-width: 1240px) 1200px, 100vw"
                        className={styles.image}
                      />
                    </button>
                  )}
                  <p className={styles.caption}>{item.note}</p>
                </div>
              );
            })}
          </div>
        </div>
        <p className={styles.note}>{sitePlans.note}</p>
      </div>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={zoomed ? `${zoomed.name} floor plate` : "Floor plate"}
        onClose={() => setZoomed(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setZoomed(null);
        }}
      >
        {zoomed ? (
          <>
            <button type="button" className={styles.close} onClick={() => setZoomed(null)}>
              Close
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={zoomed.image} alt={zoomed.alt} className={styles.dialogImage} />
          </>
        ) : null}
      </dialog>
    </section>
  );
}
