import { useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

const TESTIMONIALS = [
  {
    name: "Banker Agarwal",
    role: "Executive Chef",
    quote:
      "Excellent variety of veggies, fruits & dry fruits. The quality is consistently top-notch and delivery is always punctual.",
    initials: "BA",
  },
  {
    name: "Priya Sharma",
    role: "Boutique Hotelier",
    quote:
      "EXOFRESH hampers are the centrepiece of every guest welcome. Our visitors keep asking where we source these exotic fruits from.",
    initials: "PS",
  },
  {
    name: "Rohan Mehta",
    role: "Restaurateur",
    quote:
      "From Japanese melons to Mexican avocados — the freshness is unmatched in Raipur. EXOFRESH is now an extension of our kitchen.",
    initials: "RM",
  },
  {
    name: "Sneha Kapoor",
    role: "Wedding Planner",
    quote:
      "Their festive hampers stole the show at three of my recent weddings. Presentation, taste, and timing — all flawless.",
    initials: "SK",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (dir: number) => {
    setDirection(dir);
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x < -threshold || info.velocity.x < -500) paginate(1);
    else if (info.offset.x > threshold || info.velocity.x > 500) paginate(-1);
  };

  const current = TESTIMONIALS[index];

  return (
    <section className="section-pad bg-[var(--surface-container)]">
      <div className="container-exo">
        <div className="text-center">
          <Eyebrow>What Our Clients Say</Eyebrow>
          <h2 className="exo-h2 mt-4">Trusted by customers across Raipur</h2>
          <p className="exo-body-md text-[var(--on-surface-variant)] mt-3">
            Swipe the card left or right — just like Tinder.
          </p>
        </div>

        <div className="relative mt-12 mx-auto max-w-2xl h-[340px] sm:h-[300px]">
          {/* peek of next card behind */}
          <div className="absolute inset-0 translate-y-4 scale-95 rounded-[4px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] opacity-60" />
          <div className="absolute inset-0 translate-y-2 scale-[0.975] rounded-[4px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] opacity-80" />

          <AnimatePresence custom={direction} mode="popLayout">
            <motion.div
              key={index}
              custom={direction}
              initial={{ x: direction > 0 ? 400 : direction < 0 ? -400 : 0, opacity: 0, rotate: direction * 8 }}
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              exit={{ x: direction > 0 ? -500 : 500, opacity: 0, rotate: direction > 0 ? -20 : 20, transition: { duration: 0.35 } }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.7}
              onDragEnd={onDragEnd}
              whileTap={{ cursor: "grabbing" }}
              style={{ cursor: "grab" }}
              className="absolute inset-0 rounded-[4px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] exo-card-border shadow-signature p-8 sm:p-10 flex flex-col justify-between select-none"
            >
              <div>
                <div className="flex gap-1 text-[var(--primary)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-5 font-serif italic text-xl sm:text-2xl leading-snug text-[var(--on-surface)]">
                  “{current.quote}”
                </p>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--primary-container)] text-white flex items-center justify-center font-semibold">
                  {current.initials}
                </div>
                <div>
                  <div className="font-semibold text-[var(--on-surface)]">{current.name}</div>
                  <div className="exo-eyebrow text-[var(--on-surface-variant)]">{current.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => paginate(-1)}
            aria-label="Previous"
            className="w-11 h-11 rounded-full border border-[var(--outline-variant)] hover:border-[var(--primary)] hover:text-[var(--primary)] flex items-center justify-center transition-colors bg-[var(--surface-lowest)]"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-[var(--primary)]" : "w-1.5 bg-[var(--outline-variant)]"}`}
              />
            ))}
          </div>
          <button
            onClick={() => paginate(1)}
            aria-label="Next"
            className="w-11 h-11 rounded-full border border-[var(--outline-variant)] hover:border-[var(--primary)] hover:text-[var(--primary)] flex items-center justify-center transition-colors bg-[var(--surface-lowest)]"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}