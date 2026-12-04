import type { CSSProperties } from "react";
import {
  depositTotal,
  deposits,
  formatDeposit,
  type DepositSchedule,
} from "@/content/deposits";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Deposits.module.css";

function ScheduleCard({ schedule }: { schedule: DepositSchedule }) {
  const total = depositTotal(schedule);

  return (
    <article className={styles.card}>
      <header className={styles.cardHead}>
        <h3>{schedule.name}</h3>
        <p className={styles.total}>
          <span>Total deposit</span>
          <strong>{formatDeposit(total)}</strong>
        </p>
      </header>
      <div className={styles.bar} aria-hidden="true">
        {schedule.steps.map((step) => (
          <span key={step.label} style={{ flexGrow: step.amount }} />
        ))}
      </div>
      <ol
        className={styles.steps}
        style={{ "--steps": schedule.steps.length } as CSSProperties}
      >
        {schedule.steps.map((step) => (
          <li key={step.label}>
            <span>{step.label}</span>
            <strong>{formatDeposit(step.amount)}</strong>
          </li>
        ))}
      </ol>
      <div className={styles.foot}>
        <p>{schedule.payment}</p>
        <Button href="#register" variant="solid" className={styles.reserve}>
          {deposits.reserveLabel}
        </Button>
      </div>
    </article>
  );
}

export function Deposits() {
  return (
    <section id="deposits" className={`pad ${styles.section}`} aria-labelledby="deposits-title">
      <div className="wrap">
        <header className={styles.head}>
          <div>
            <p className="eyebrow">{deposits.eyebrow}</p>
            <h2 id="deposits-title">{deposits.title}</h2>
          </div>
          <p className={styles.lead}>{deposits.description}</p>
        </header>
        <div className={styles.grid}>
          {deposits.schedules.map((schedule) => (
            <Reveal key={schedule.id} className={styles.reveal}>
              <ScheduleCard schedule={schedule} />
            </Reveal>
          ))}
        </div>
        <p className={styles.note}>{deposits.note}</p>
      </div>
    </section>
  );
}
