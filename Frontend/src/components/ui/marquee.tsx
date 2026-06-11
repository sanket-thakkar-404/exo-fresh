import type { ReactNode } from "react";

export function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden bg-[var(--primary-container)] text-white py-3">
      <div className="exo-marquee-track flex w-max gap-12">
        <div className="flex shrink-0 gap-12 px-6">{children}</div>
        <div className="flex shrink-0 gap-12 px-6" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}