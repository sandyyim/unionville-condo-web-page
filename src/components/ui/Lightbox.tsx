"use client";

/**
 * Phase 4: add zoom toggle, arrow navigation, and focus trap.
 */
import { useEffect, useRef } from "react";
import styles from "./Lightbox.module.css";

type Props = {
  open: boolean;
  src: string;
  alt: string;
  onClose: () => void;
};

export function Lightbox({ open, src, alt, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && src && !dialog.open) dialog.showModal();
    if ((!open || !src) && dialog.open) dialog.close();
  }, [open, src]);

  if (!open || !src) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <button type="button" className={styles.close} onClick={onClose}>
        Close
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className={styles.image} />
    </dialog>
  );
}
