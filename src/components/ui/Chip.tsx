import styles from "./Chip.module.css";

type IconName = "car" | "train" | "shop" | "hospital";

type Props = {
  icon: IconName;
  label: string;
  value: string;
};

function ChipIcon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
      {name === "car" ? (
        <>
          <path d="M4 15.5V12.2L6.2 7.5h11.6L20 12.2v3.3" {...common} />
          <path d="M4 13.2h16M7 17.2a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6zM17 17.2a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6z" {...common} />
        </>
      ) : null}
      {name === "train" ? (
        <>
          <rect x="6" y="3.5" width="12" height="13" rx="2.5" {...common} />
          <path d="M6 11h12M9 16.5 7.5 20M15 16.5 16.5 20M9 7.2h.01M15 7.2h.01" {...common} />
        </>
      ) : null}
      {name === "shop" ? (
        <>
          <path d="M5 9.5h14l-1.2 9.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 9.5z" {...common} />
          <path d="M8.5 9.2V7.2A3.5 3.5 0 0 1 12 3.7a3.5 3.5 0 0 1 3.5 3.5v2" {...common} />
        </>
      ) : null}
      {name === "hospital" ? (
        <>
          <path
            d="M6.2 2.4h11.4v7.6h3.8v11.4H2.6V7.6h3.6V2.4z"
            {...common}
          />
          <path d="M11.9 4.5v4M9.9 6.5h4" {...common} />
          <path d="M9.8 13.2h4.2M9.8 16.6h4.2" {...common} />
        </>
      ) : null}
    </svg>
  );
}

export function Chip({ icon, label, value }: Props) {
  return (
    <div className={styles.chip}>
      <span className={styles.iconWrap}>
        <ChipIcon name={icon} />
      </span>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}
