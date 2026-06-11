import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline-light" | "pill";
type Size = "sm" | "md" | "lg";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

const base =
  "exo-btn inline-flex items-center justify-center gap-2 rounded-[4px] transition-all duration-300 ease-out hover:-translate-y-[2px] focus-visible:outline-2 focus-visible:outline-[var(--primary-container)] disabled:opacity-50 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  sm: "h-9 px-4",
  md: "h-11 px-6",
  lg: "h-14 px-8",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--primary)] text-[var(--on-primary)] hover:bg-[var(--primary-container)]",
  secondary:
    "bg-[var(--surface-lowest)] text-[var(--on-surface)] border border-[var(--outline-variant)] hover:border-[var(--primary-container)] hover:text-[var(--primary)]",
  ghost:
    "bg-transparent text-[var(--on-surface)] border border-transparent hover:text-[var(--primary)]",
  "outline-light":
    "bg-transparent text-white border border-white/80 hover:bg-white hover:text-[var(--primary)]",
  pill: "rounded-full bg-[var(--primary-container)] text-white px-5 h-9 hover:bg-[var(--primary)]",
};

export const ExoButton = forwardRef<HTMLButtonElement, Props>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(base, sizes[size], variants[variant], className)}
      {...props}
    />
  ),
);
ExoButton.displayName = "ExoButton";