import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import styles from "./SectionHead.module.css";

type Props = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
};

export function SectionHead({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: Props) {
  return (
    <header
      className={[
        styles.head,
        align === "center" ? styles.center : "",
        dark ? styles.dark : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className={styles.title}>{title}</h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
