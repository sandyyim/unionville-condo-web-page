"use client";

import { useId } from "react";
import styles from "./Accordion.module.css";

export type AccordionItem = { id: string; question: string; answer: string };

type Props = {
  items: AccordionItem[];
};

export function Accordion({ items }: Props) {
  const baseId = useId();

  return (
    <div className={styles.list}>
      {items.map((item, index) => {
        const panelId = `${baseId}-${index}`;
        return (
          <details key={item.id} className={styles.item}>
            <summary className={styles.summary}>{item.question}</summary>
            <div id={panelId} className={styles.panel}>
              <p>{item.answer}</p>
            </div>
          </details>
        );
      })}
    </div>
  );
}
