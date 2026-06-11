import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface Props extends HTMLAttributes<HTMLSpanElement> {
  tone?: "default" | "light" | "muted";
}

export function Eyebrow({ className, tone = "default", ...props }: Props) {
  const tones = {
    default: "text-[var(--primary)]",
    light: "text-white/80",
    muted: "text-[var(--on-surface-variant)]",
  };
  return <span className={cn("exo-eyebrow", tones[tone], className)} {...props} />;
}