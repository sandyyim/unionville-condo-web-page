"use client";

import Link from "next/link";
import { site } from "@/content/site";
import { useLockBody } from "@/hooks/useLockBody";
import styles from "./MobileNav.module.css";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: Props) {
  useLockBody(open);

  if (!open) return null;

  return (
    <div id="mobile-nav" className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.panel}>
        <button type="button" className={styles.close} onClick={onClose}>
          Close
        </button>
        <nav className={styles.nav}>
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.link}
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
          <Link href="#register" className={styles.link} onClick={onClose}>
            {site.navCta}
          </Link>
        </nav>
      </div>
    </div>
  );
}
