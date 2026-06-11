import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, ChefHat, Star, Truck, ShieldCheck } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ExoButton } from "@/components/ui/exo-button";
import { ClientCard } from "@/components/ui/client-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { clients } from "@/lib/products";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Our Esteemed Clients — EXOFRESH Portfolio" },
      { name: "description", content: "23+ active hotels, restaurants, and fine-dining partners trust EXOFRESH for premium produce." },
      { property: "og:title", content: "EXOFRESH — Portfolio" },
      { property: "og:description", content: "23+ premium partners across hospitality." },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <section className="pt-12 lg:pt-16 pb-10 bg-[var(--surface)]">
        <div className="container-exo text-center">
          <Eyebrow>Portfolio</Eyebrow>
          <h1 className="exo-h1 mt-4">Our Esteemed Clients</h1>
          <div className="mt-6 flex flex-wrap justify-center gap-6 exo-eyebrow text-[var(--on-surface-variant)]">
            <span className="inline-flex items-center gap-2"><Building2 size={14}/> 23+ Active Orders</span>
            <span className="inline-flex items-center gap-2"><ChefHat size={14}/> Hotels & Restaurants</span>
            <span className="inline-flex items-center gap-2"><Star size={14}/> Premium Partners</span>
            <span className="inline-flex items-center gap-2"><Truck size={14}/> Same-Day Delivery</span>
          </div>
        </div>
      </section>

      <section className="pb-20 bg-[var(--surface)]">
        <div className="container-exo">
          <Stagger className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {clients.map((c) => (
              <StaggerItem key={c.id}><ClientCard client={c}/></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-pad bg-[var(--inverse-surface)] text-white">
        <div className="container-exo grid gap-12 lg:grid-cols-2 items-start">
          <Reveal>
            <Eyebrow tone="light">Performance Data</Eyebrow>
            <h2 className="exo-h2 text-white mt-4">Order Summary by Category</h2>
            <p className="exo-body-md text-white/70 mt-5 max-w-md">
              Our logistics network ensures that whether it's a boutique cafe or a sprawling luxury resort, the quality remains uncompromising.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-y-8 gap-x-12 max-w-md">
              {[
                { n: 8, label: "Hotels & Resorts" },
                { n: 10, label: "Restaurants & Cafes" },
                { n: 3, label: "Corporate Partners" },
                { n: 2, label: "Media & Healthcare" },
              ].map((s) => (
                <div key={s.label} className="border-t border-white/15 pt-4">
                  <div className="font-serif text-3xl text-[var(--inverse-primary)]">
                    <CountUp to={s.n} />
                  </div>
                  <div className="exo-eyebrow text-white/60 mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="border border-white/15 bg-white/[0.03] rounded-[4px] p-8 lg:p-10">
              <div className="w-12 h-12 rounded-[4px] bg-[var(--inverse-primary)]/15 grid place-items-center mb-6">
                <ShieldCheck size={22} className="text-[var(--inverse-primary)]" strokeWidth={1.5}/>
              </div>
              <h3 className="font-serif text-2xl text-white">100% Delivery Success Rate</h3>
              <p className="exo-body-md text-white/70 mt-4">
                Successfully delivered premium quality products to all our clients today. We maintain strict cold-chain protocols and artisanal handling for every single SKU.
              </p>
              <div className="mt-6">
                <span className="exo-eyebrow rounded-full bg-[var(--inverse-primary)]/15 text-[var(--inverse-primary)] px-3 py-1.5">● Operational Status: Optimal</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="container-exo text-center">
          <h2 className="exo-h2">Ready to Elevate Your Establishment?</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact"><ExoButton variant="primary">Place Your Order</ExoButton></Link>
            <Link to="/products"><ExoButton variant="secondary">View Product Catalog</ExoButton></Link>
          </div>
        </div>
      </section>
    </>
  );
}