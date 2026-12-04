import { facts } from "@/content/facts";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Facts.module.css";

export function Facts() {
  return (
    <section className={styles.section} aria-label="Quick facts">
      <div className={`wrap ${styles.grid}`}>
        {facts.map((fact) => (
          <Reveal key={fact.label} className={styles.item}>
            <p className={styles.label}>{fact.label}</p>
            <p className={styles.value}>
              {fact.value.includes("\n") ? (
                <span className={styles.lines}>
                  {fact.value.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              ) : (
                fact.value
              )}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
