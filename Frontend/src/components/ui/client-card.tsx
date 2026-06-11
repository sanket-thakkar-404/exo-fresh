import type { Client } from "@/lib/products";

export function ClientCard({ client }: { client: Client }) {
  return (
    <div className="exo-card-border bg-[var(--surface-lowest)] rounded-[4px] p-5 flex flex-col items-center text-center gap-3">
      <div className="w-14 h-14 rounded-[4px] bg-[var(--primary-container)]/15 flex items-center justify-center">
        <span className="font-serif text-lg text-[var(--primary)]">{client.monogram}</span>
      </div>
      <div className="flex flex-col gap-1 w-full">
        <div className="font-semibold text-[var(--on-surface)] tracking-wide">{client.name}</div>
        <div className="exo-eyebrow text-[var(--on-surface-variant)]">{client.category}</div>
      </div>
      <div className="w-full pt-3 border-t border-[var(--outline-variant)] flex items-center justify-between exo-label text-[var(--on-surface-variant)]">
        <span>{client.id}</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-container)]" />
          ACTIVE ORDER
        </span>
      </div>
    </div>
  );
}