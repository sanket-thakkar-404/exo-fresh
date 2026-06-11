import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  containerClassName?: string;
}

const fieldBase =
  "w-full bg-transparent border border-[var(--outline-variant)] rounded-[4px] px-4 py-3 exo-body-md text-[var(--on-surface)] placeholder:text-[var(--on-surface-variant)]/60 transition-colors duration-200 focus:outline-none focus:border-[var(--primary-container)]";

export const ExoInput = forwardRef<HTMLInputElement, Props>(
  ({ label, containerClassName, className, id, ...props }, ref) => (
    <div className={cn("flex flex-col gap-2", containerClassName)}>
      {label && (
        <label htmlFor={id} className="exo-eyebrow text-[var(--on-surface-variant)]">
          {label}
        </label>
      )}
      <input ref={ref} id={id} className={cn(fieldBase, className)} {...props} />
    </div>
  ),
);
ExoInput.displayName = "ExoInput";

interface TAProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  containerClassName?: string;
}

export const ExoTextarea = forwardRef<HTMLTextAreaElement, TAProps>(
  ({ label, containerClassName, className, id, ...props }, ref) => (
    <div className={cn("flex flex-col gap-2", containerClassName)}>
      {label && (
        <label htmlFor={id} className="exo-eyebrow text-[var(--on-surface-variant)]">
          {label}
        </label>
      )}
      <textarea ref={ref} id={id} className={cn(fieldBase, "min-h-[100px] resize-y", className)} {...props} />
    </div>
  ),
);
ExoTextarea.displayName = "ExoTextarea";