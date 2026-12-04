import styles from "./Logo.module.css";

type Props = {
  compact?: boolean;
  className?: string;
};

export function Logo({ compact = false, className }: Props) {
  return (
    <svg
      className={[styles.logo, compact ? styles.compact : "", className]
        .filter(Boolean)
        .join(" ")}
      viewBox="0 0 248 40"
      role="img"
      aria-label="Unionville"
    >
      <text x="0" y="30" className={styles.wordmark}>
        Unionville
      </text>
    </svg>
  );
}
