import { createFileRoute, Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import hampersHero from "@/assets/hampers-hero.jpg";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ExoButton } from "@/components/ui/exo-button";
import { HamperCard } from "@/components/ui/hamper-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { hampers } from "@/lib/products";

export const Route = createFileRoute("/hampers")({
  head: () => ({
    meta: [
      { title: "Artisanal Curated Hampers — EXOFRESH" },
      { name: "description", content: "Elevating the art of giving with hand-selected farm-fresh harvests and artisanal treasures from across the globe." },
      { property: "og:title", content: "EXOFRESH — Hampers" },
      { property: "og:description", content: "Hand-curated luxury hampers for every milestone." },
      { property: "og:image", content: hampersHero },
    ],
  }),
  component: HampersPage,
});

const testimonials = [
  { name: "Eleanor Vines", role: "Creative Director, Aura Global", quote: "For our annual leadership retreat, EXOFRESH delivered 50 custom corporate hampers that exceeded every expectation. The attention to detail was unparalleled." },
  { name: "Julian Thorne", role: "Lead Wedding Planner, Lucretia", quote: "The wedding hampers were the highlight of our welcome lounge. Our guests couldn't stop talking about the exotic fruits and beautiful packaging." },
  { name: "Sophia Chen", role: "Head of Operations, Smith", quote: "A truly exceptional service. The ability to customize each component while maintaining a high-end botanical aesthetic is what sets them apart." },
];

export default function HampersPage() {
  return (
    <>
      <section className="relative">
        <div className="absolute inset-0">
          <img src={hampersHero} alt="Luxury hamper composition with wine and exotic fruits" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"/>
        </div>
        <div className="relative container-exo py-24 lg:py-32 text-white min-h-[60vh] flex flex-col justify-end">
          <Eyebrow tone="light">Gifting Redefined</Eyebrow>
          <h1 className="exo-display text-white mt-4 max-w-2xl">Artisanal Curated Hampers</h1>
          <p className="exo-body-lg text-white/85 mt-5 max-w-xl">
            Elevating the art of giving with hand-selected premium items, farm-fresh harvests, and artisanal treasures from across the globe.
          </p>
          <div className="mt-7"><ExoButton variant="outline-light">Explore Collection</ExoButton></div>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="container-exo">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <Eyebrow>The Archive</Eyebrow>
              <h2 className="exo-h2 mt-4">Curated For Every Milestone</h2>
            </Reveal>
            <p className="exo-body-md italic text-[var(--on-surface-variant)]">Refinement in every detail.</p>
          </div>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {hampers.map((h) => (
              <StaggerItem key={h.slug}><HamperCard hamper={h}/></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-pad bg-[var(--primary-container)] text-white">
        <div className="container-exo grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <Eyebrow tone="light">Bespoke Creations</Eyebrow>
            <h2 className="exo-h2 mt-4 text-white">Build Your Own Hamper</h2>
            <div className="mt-10 flex flex-col gap-6">
              {[
                { n: "01", t: "Select Your Vessel", d: "Choose from hand-woven baskets, signature wooden crates, or minimalist silk boxes." },
                { n: "02", t: "Curate the Content", d: "Hand-pick from our seasonal harvests, artisanal pantry, and premium lifestyle items." },
                { n: "03", t: "Personal Touch", d: "Add a handwritten calligraphy note and schedule your express delivery." },
              ].map((s) => (
                <div key={s.n} className="flex gap-5 border-t border-white/15 pt-5">
                  <div className="font-serif text-3xl text-[var(--inverse-primary)]">{s.n}</div>
                  <div>
                    <div className="exo-eyebrow text-white">{s.t}</div>
                    <div className="exo-body-md text-white/75 mt-2">{s.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-white/25 rounded-[4px] p-10 text-center">
            <div className="text-4xl mb-4">✎</div>
            <h3 className="font-serif text-2xl text-white">Ready to design something unique?</h3>
            <p className="exo-body-md text-white/75 mt-3">Our concierge will guide you through every detail.</p>
            <a href="https://wa.me/919876543210?text=I'd%20like%20to%20build%20a%20custom%20hamper" target="_blank" rel="noreferrer">
              <ExoButton variant="secondary" className="mt-6">Start Customizing</ExoButton>
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="container-exo">
          <Reveal className="text-center">
            <Eyebrow>Voices of Excellence</Eyebrow>
            <h2 className="exo-h2 mt-4">The EXOFRESH Experience</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="exo-card-border bg-[var(--surface-lowest)] rounded-[4px] p-7 flex flex-col gap-4">
                <div className="flex gap-0.5 text-[var(--secondary)]">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor"/>)}
                </div>
                <p className="font-serif italic text-lg text-[var(--on-surface)]">"{t.quote}"</p>
                <div className="mt-auto pt-4 border-t border-[var(--outline-variant)]">
                  <div className="font-semibold text-[var(--on-surface)]">{t.name}</div>
                  <div className="exo-eyebrow text-[var(--on-surface-variant)] mt-1">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="container-exo text-center max-w-2xl mx-auto">
          <h2 className="exo-h1">Gift a Taste of the World</h2>
          <p className="exo-body-lg text-[var(--on-surface-variant)] mt-5">
            Discover why EXOFRESH is the preferred choice for those who seek the extraordinary. Global flavors, delivered with artisanal soul.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/hampers"><ExoButton variant="primary">Shop All Hampers</ExoButton></Link>
            <ExoButton variant="secondary">Download Catalog</ExoButton>
          </div>
        </div>
      </section>
    </>
  );
}