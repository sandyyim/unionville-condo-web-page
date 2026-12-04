"use client";

import { useInView } from "@/hooks/useInView";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function Reveal({ children, className }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={["reveal", inView ? "in" : "", className].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
}
