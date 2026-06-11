import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Leaf, User, Link as LinkIcon, Mail } from "lucide-react";
import aboutBanner from "@/assets/about-banner.jpg";
import aboutFruits from "@/assets/about-fruits.jpg";
import portrait from "@/assets/julian-portrait.jpg";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ExoButton } from "@/components/ui/exo-button";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "A Legacy of Freshness — About EXOFRESH" },
      { name: "description", content: "For three generations, EXOFRESH has curated the world's most exquisite flavors with uncompromising elegance." },
      { property: "og:title", content: "About EXOFRESH" },
      { property: "og:description", content: "A legacy of freshness since 1994." },
      { property: "og:image", content: aboutBanner },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="pt-12 lg:pt-16 pb-10 bg-[var(--surface)]">
        <div className="container-exo text-center max-w-3xl mx-auto">
          <Eyebrow>Established 1994</Eyebrow>
          <h1 className="exo-h1 mt-4">A Legacy of Freshness</h1>
          <p className="exo-body-lg text-[var(--on-surface-variant)] mt-5">
            For three generations, we have curated the world's most exquisite flavors, bringing the orchard's purity directly to your table with uncompromising elegance.
          </p>
        </div>
      </section>

      <div className="container-exo">
        <img src={aboutBanner} alt="Ornate display cases with exotic fruits" className="w-full aspect-[16/7] object-cover"/>
      </div>

      <section className="section-pad bg-[var(--surface-container)]">
        <div className="container-exo grid gap-12 lg:grid-cols-2 items-start">
          <Reveal>
            <Eyebrow>Our Heritage</Eyebrow>
            <h2 className="exo-h2 mt-4">Sourcing nature's best from across the globe</h2>
            <p className="exo-body-md text-[var(--on-surface-variant)] mt-6">
              What began as a small family pursuit of the perfect heirloom apple has grown into a global network of artisanal growers. Every piece is inspected for color, sweetness, and structural integrity.
            </p>
            <p className="exo-body-md text-[var(--on-surface-variant)] mt-4">
              Our experts travel from the volcanic slopes of Sicily to the misty mountains of Hokkaido, hand-selecting each variety for its unique aromatic profile and textural perfection. We don't just sell fruit; we curate edible art.
            </p>
            <blockquote className="mt-8 border-l-2 border-[var(--primary-container)] pl-5">
              <p className="font-serif italic text-xl text-[var(--on-surface)]">
                "Freshness is not a metric, it's a promise we've kept for 30 years."
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={0.15}>
            <img src={aboutFruits} alt="Editorial fruit still life" className="w-full aspect-square object-cover shadow-signature"/>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface-container)]">
        <div className="container-exo">
          <Reveal className="text-center"><h2 className="exo-h2">Built on Principles</h2></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { Icon: Award, title: "Quality", desc: "Only the top 1% of global harvests meet the EXOFRESH standard. Every piece is inspected for color, sweetness, and structural integrity." },
              { Icon: Leaf, title: "Ethical Sourcing", desc: "We partner directly with farmers, ensuring fair compensation and supporting regenerative agricultural practices that protect the land for future generations." },
              { Icon: User, title: "Personalized Service", desc: "From custom hamper curation to scheduled home deliveries, our concierge team treats every order as a bespoke experience for our discerning clients." },
            ].map((p) => (
              <div key={p.title} className="exo-card-border bg-[var(--surface-lowest)] rounded-[4px] p-8">
                <p.Icon size={22} strokeWidth={1.5} className="text-[var(--primary)]"/>
                <h3 className="font-serif text-2xl mt-6 text-[var(--on-surface)]">{p.title}</h3>
                <p className="exo-body-md text-[var(--on-surface-variant)] mt-3">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--surface-container)] border-t border-[var(--outline-variant)]">
        <div className="container-exo grid grid-cols-3 divide-x divide-[var(--outline-variant)]">
          {[
            { n: 70, suffix: "+", label: "Countries Reached" },
            { n: 50, suffix: "+", label: "Artisanal Products" },
            { n: 30, suffix: "+", label: "Private Clients" },
          ].map((s) => (
            <div key={s.label} className="text-center px-6">
              <div className="font-serif text-4xl text-[var(--primary)]"><CountUp to={s.n} suffix={s.suffix}/></div>
              <div className="exo-eyebrow text-[var(--on-surface-variant)] mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-[var(--surface-container)]">
        <div className="container-exo grid gap-12 lg:grid-cols-2 items-center">
          <Reveal><img src={portrait} alt="Julian Exo" className="w-full aspect-[4/5] object-cover"/></Reveal>
          <Reveal delay={0.15}>
            <Eyebrow>The Visionary</Eyebrow>
            <h2 className="exo-h1 mt-4 not-italic font-normal">Julian Exo</h2>
            <p className="exo-body-md text-[var(--on-surface-variant)] mt-6">
              "EXOFRESH was born from a simple realization: the world has forgotten the taste of fruit that has truly ripened under the sun. My mission is to reconnect people with that pure, forgotten sensory joy."
            </p>
            <p className="exo-body-md text-[var(--on-surface-variant)] mt-4">
              As a third-generation pomologist, Julian has spent decades cultivating relationships with small-scale orchards across five continents. His expertise ensures that every EXOFRESH product is a masterpiece of flavor.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="Website" className="w-10 h-10 border border-[var(--outline-variant)] rounded-[4px] grid place-items-center hover:border-[var(--primary-container)] transition-colors"><LinkIcon size={14} strokeWidth={1.5}/></a>
              <a href="#" aria-label="Email" className="w-10 h-10 border border-[var(--outline-variant)] rounded-[4px] grid place-items-center hover:border-[var(--primary-container)] transition-colors"><Mail size={14} strokeWidth={1.5}/></a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[var(--inverse-surface)] text-white">
        <div className="container-exo text-center max-w-xl mx-auto">
          <Eyebrow tone="light">Experience the Extraordinary</Eyebrow>
          <p className="exo-body-lg text-white/80 mt-5">
            Join our inner circle of flavor connoisseurs and bring the legacy of freshness into your home.
          </p>
          <div className="mt-8"><Link to="/products"><ExoButton variant="outline-light">Browse the Collection</ExoButton></Link></div>
        </div>
      </section>
    </>
  );
}