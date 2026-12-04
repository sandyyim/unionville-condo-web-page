import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import styles from "./Button.module.css";

type Variant = "solid" | "accent" | "ghost" | "line";

type Common = {
  variant?: Variant;
  className?: string;
};

type ButtonProps = Common &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type LinkProps = Common &
  ComponentPropsWithoutRef<typeof Link> & { href: string };

const variantClass: Record<Variant, string> = {
  solid: "btn--solid",
  accent: "btn--accent",
  ghost: "btn--ghost",
  line: "btn--line",
};

function classes(variant: Variant, className?: string) {
  return ["btn", variantClass[variant], styles.root, className]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: ButtonProps | LinkProps) {
  const { variant = "solid", className, ...rest } = props;

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest;
    return (
      <Link href={href} className={classes(variant, className)} {...linkRest} />
    );
  }

  const { type = "button", ...buttonRest } = rest as ButtonProps;
  return (
    <button
      type={type}
      className={classes(variant, className)}
      {...buttonRest}
    />
  );
}
