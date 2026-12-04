"use client";

import styles from "./Pills.module.css";

type Option = { value: string; label: string };

type Props = {
  name: string;
  options: Option[];
  value?: string;
  onChange: (value: string) => void;
  legend: string;
};

export function Pills({ name, options, value, onChange, legend }: Props) {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.row}>
        {options.map((option) => {
          const selected = value === option.value;
          return (
            <label
              key={option.value}
              className={[styles.pill, selected ? styles.selected : ""]
                .filter(Boolean)
                .join(" ")}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
                className="srOnly"
              />
              {option.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
