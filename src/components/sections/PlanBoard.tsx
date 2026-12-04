"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import levels from "@/content/floorLevels.json";
import type { PlanRow } from "@/content/plans";
import styles from "./FloorPlans.module.css";

type Floor = {
  label: string;
  src: string;
  width: number;
  height: number;
};

type Featured = {
  model: string;
  floors: Floor[];
};

const floorLevels = levels as Record<string, Featured>;

type Props = {
  collectionId: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  models: PlanRow[];
};

export function PlanBoard({
  collectionId,
  summary,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  models,
}: Props) {
  const featured = floorLevels[collectionId];
  const floors = featured?.floors ?? [];
  const model =
    models.find((item) => item.name === featured?.model) ?? models[0];
  const [floorIndex, setFloorIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const floor = floors[floorIndex] ?? floors[0];

  return (
    <div className={styles.board}>
      {summary ? <p className={styles.summary}>{summary}</p> : null}
      {model ? (
        <div className={styles.heading}>
          <h3 className={styles.modelName}>{model.name}</h3>
          <p className={styles.modelDetails}>{model.details}</p>
        </div>
      ) : null}
      <div className={styles.stage}>
        <div className={styles.photoWrap}>
          <Image
            src={image}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            className={styles.photo}
          />
        </div>
        <div className={styles.sheetWrap}>
          <div className={styles.sheetInner}>
          <div className={styles.sheetTabs} role="tablist" aria-label="Floors">
            {floors.map((item, index) => {
              const selected = item.src === floor?.src;
              return (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={[styles.sheetTab, selected ? styles.sheetTabActive : ""]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => setFloorIndex(index)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          {floor ? (
            <button
              type="button"
              className={styles.enlarge}
              onClick={() => dialogRef.current?.showModal()}
            >
              <span className={styles.sheetFrame}>
                <Image
                  src={floor.src}
                  alt={`${model?.name ?? "Home"} ${floor.label} floor plan`}
                  width={floor.width}
                  height={floor.height}
                  sizes="(min-width: 860px) 520px, 92vw"
                  className={styles.sheet}
                />
              </span>
              <span className={styles.enlargeHint}>Tap the plan to enlarge</span>
            </button>
          ) : null}
          </div>
        </div>
      </div>
      {floor ? (
        <dialog
          ref={dialogRef}
          className={styles.lightbox}
          aria-label={`${model?.name ?? "Home"} ${floor.label} floor plan`}
        >
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
          <Image
            src={floor.src}
            alt={`${model?.name ?? "Home"} ${floor.label} floor plan`}
            width={floor.width}
            height={floor.height}
            sizes="(min-width: 1100px) 1100px, 96vw"
            quality={90}
            className={styles.lightboxImage}
          />
        </dialog>
      ) : null}
    </div>
  );
}
