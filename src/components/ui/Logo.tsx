import styles from "./Logo.module.css";

type Props = {
  compact?: boolean;
  className?: string;
};

export function Logo({ compact = false, className }: Props) {
  return (
    <img
      src="/images/logo.png"
      alt=""
      width={750}
      height={191}
      className={[styles.logo, compact ? styles.compact : "", className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
