import { whyInvest } from "@/content/why-invest";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./WhyInvest.module.css";

export function WhyInvest() {
  return (
    <section id="why-invest" className="pad">
      <div className="wrap">
        <SectionHead
          eyebrow="The vision"
          title="A place to grow, connect and belong"
          align="center"
        />
        <div className={styles.grid}>
          {whyInvest.map((item, index) => (
            <Reveal key={item.title} className={styles.card}>
              <span className={styles.num}>{index + 1}</span>
              <h3 className={styles.title}>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
