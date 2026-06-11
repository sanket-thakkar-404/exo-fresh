import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Variant = "rare" | "premium" | "best" | "gift" | "new" | "origin" | "status";

interface Props extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

const styles: Record<Variant, string> = {
  rare: "bg-[var(--primary-container)] text-white",
  premium: "bg-[var(--secondary-container)] text-[var(--on-secondary-container)]",
  best: "bg-[#0d1f12] text-white",
  gift: "bg-[var(--primary-container)] text-white",
  new: "bg-[var(--primary-container)] text-white",
  origin: "bg-[var(--secondary-container)] text-[var(--on-secondary-container)] rounded-full",
  status: "bg-[var(--primary-container)]/30 text-[var(--on-primary-container)] rounded-full",
};

export function Chip({ className, variant = "rare", ...props }: Props) {
  return (
    <span
      className={cn(
        "exo-eyebrow inline-flex items-center px-3 py-1.5 rounded-[2px]",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}