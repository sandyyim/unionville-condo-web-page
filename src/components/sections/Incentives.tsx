import { incentives } from "@/content/incentives";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Incentives.module.css";

const { whyHere, earlyAccess } = incentives;

type Point = (typeof whyHere.points)[number] | (typeof earlyAccess.points)[number];

function Mark({ kind }: { kind: "spark" | "check" }) {
  if (kind === "spark") {
    return (
      <svg viewBox="0 0 20 20" width="16" height="16">
        <path
          fill="currentColor"
          d="M10 0.8 11.7 7.1 18.2 8.8 12.6 11.5 14.2 18 10 14.4 5.8 18 7.4 11.5 1.8 8.8 8.3 7.1Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" width="18" height="18">
      <path
        d="M4 10.5 8 14.5 16 5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Points({ points, kind }: { points: readonly Point[]; kind: "spark" | "check" }) {
  return (
    <ul className={styles.points}>
      {points.map((point) => (
        <li key={`${point.before ?? ""}${point.strong}${point.text ?? ""}`}>
          <span className={styles.mark} aria-hidden>
            <Mark kind={kind} />
          </span>
          <span>
            {point.before}
            <strong>{point.strong}</strong>
            {point.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Incentives() {
  return (
    <section id="incentives" className={`pad sectionDark ${styles.section}`}>
      <div className="wrap">
        <div className={styles.grid}>
          <Reveal className={styles.panel}>
            <p className={styles.kicker}>{whyHere.badge}</p>
            <h2 className={styles.title}>{whyHere.title}</h2>
            <p className={styles.lead}>{whyHere.description}</p>
            <Points points={whyHere.points} kind="spark" />
          </Reveal>
          <Reveal className={styles.panel}>
            <p className={styles.kicker}>{earlyAccess.badge}</p>
            <h2 className={styles.title}>{earlyAccess.title}</h2>
            <p className={styles.lead}>{earlyAccess.description}</p>
            <Points points={earlyAccess.points} kind="check" />
          </Reveal>
        </div>
        <p className={styles.finePrint}>{incentives.finePrint}</p>
      </div>
    </section>
  );
}
