"use client";

import { useId, useState } from "react";
import styles from "./Tabs.module.css";

export type TabItem<T extends string = string> = {
  id: T;
  label: string;
  content: React.ReactNode;
};

type Props<T extends string> = {
  items: TabItem<T>[];
  defaultId?: T;
  link?: { href: string; label: string };
};

export function Tabs<T extends string>({ items, defaultId, link }: Props<T>) {
  const [active, setActive] = useState(defaultId ?? items[0]?.id);
  const baseId = useId();
  const current = items.find((item) => item.id === active) ?? items[0];

  return (
    <div className={styles.root}>
      <div role="tablist" aria-label="Floor plans" className={styles.tablist}>
        {items.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              className={[styles.tab, selected ? styles.active : ""]
                .filter(Boolean)
                .join(" ")}
              onClick={() => setActive(item.id)}
            >
              {item.label}
          </button>
        );
        })}
        {link ? (
          <a href={link.href} className={styles.tab}>
            {link.label}
          </a>
        ) : null}
      </div>
      {current ? (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${current.id}`}
          aria-labelledby={`${baseId}-tab-${current.id}`}
          className={styles.panel}
        >
          {current.content}
        </div>
      ) : null}
    </div>
  );
}
