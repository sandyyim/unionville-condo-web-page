import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import styles from "./PhaseBar.module.css";

export function PhaseBar() {
  return (
    <div className={styles.bar}>
      <div className={`wrap ${styles.inner}`}>
        <span className={styles.dot} aria-hidden />
        <p className={styles.text}>{site.phaseMessage}</p>
        <Button href="#register" variant="line" className={styles.cta}>
          Register
        </Button>
      </div>
    </div>
  );
}
