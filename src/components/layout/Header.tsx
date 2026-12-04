"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { useScrolled } from "@/hooks/useScrolled";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MobileNav } from "./MobileNav";
import styles from "./Header.module.css";

export function Header() {
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className={[styles.header, scrolled ? styles.solid : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <div className={`wrap ${styles.inner}`}>
          <Link
            href="#top"
            className={styles.brand}
            aria-label="The Unionville Luxury Condominium"
          >
            <Logo compact={scrolled} />
          </Link>
          <nav className={styles.nav} aria-label="Primary">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Button href="#register" variant="accent" className={styles.desktopCta}>
            {site.navCta}
          </Button>
          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            Menu
          </button>
        </div>
      </header>
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
