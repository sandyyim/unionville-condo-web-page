import { highlights } from "@/content/highlights";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Highlights.module.css";

export function Highlights() {
  return (
    <section id="highlights" className="pad">
      <div className="wrap">
        <SectionHead
          eyebrow="Highlights"
          title="A neighbourhood designed to grow"
        />
        <div className={styles.grid}>
          {highlights.map((item, index) => (
            <Reveal key={item.title} className={styles.card}>
              <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
              <h3 className={styles.title}>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
