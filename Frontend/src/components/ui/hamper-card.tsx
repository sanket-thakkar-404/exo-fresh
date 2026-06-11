import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buildSimpleInquiry } from "@/lib/whatsapp";
import type { Hamper } from "@/lib/products";

export function HamperCard({ hamper, showPrice = true }: { hamper: Hamper; showPrice?: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="exo-card-border bg-[var(--surface-lowest)] rounded-[4px] flex flex-col"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={hamper.image}
          alt={hamper.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
        />
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <h3 className="font-serif text-2xl text-[var(--on-surface)]">{hamper.name}</h3>
        <p className="exo-body-md text-[var(--on-surface-variant)] flex-1">{hamper.description}</p>
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--outline-variant)]">
          {showPrice && (
            <div className="text-[var(--secondary)] font-serif text-xl">
              From ${hamper.price}
            </div>
          )}
          <a
            href={buildSimpleInquiry(hamper.name)}
            target="_blank"
            rel="noreferrer"
            className="exo-eyebrow text-[var(--primary)] inline-flex items-center gap-1.5 hover:gap-2.5 transition-all"
          >
            Order via WhatsApp <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}