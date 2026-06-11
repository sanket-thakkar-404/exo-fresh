import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ExoButton } from "@/components/ui/exo-button";
import { ExoInput } from "@/components/ui/exo-input";
import { ProductCard } from "@/components/ui/product-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { categories, products } from "@/lib/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Nature's Finest Harvest — EXOFRESH Collection" },
      { name: "description", content: "Hand-picked exotic fruits and artisanal pantry essentials curated from the world's most pristine orchards." },
      { property: "og:title", content: "EXOFRESH — The Collection" },
      { property: "og:description", content: "Hand-picked exotic fruits and artisanal pantry essentials." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <>
      <section className="pt-12 lg:pt-16 pb-10 bg-[var(--surface)]">
        <div className="container-exo text-center max-w-3xl mx-auto">
          <Eyebrow>The Collection</Eyebrow>
          <h1 className="exo-h1 mt-4">Nature's Finest Harvest</h1>
          <p className="exo-body-lg text-[var(--on-surface-variant)] mt-5">
            Hand-picked exotic fruits and artisanal pantry essentials curated from the world's most pristine orchards and sustainable estates.
          </p>
        </div>
      </section>

      <section className="bg-[var(--surface)] border-y border-[var(--outline-variant)]">
        <div className="container-exo py-5 flex flex-wrap items-center gap-3 justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`exo-eyebrow rounded-full px-4 py-2 transition-colors ${
                  active === c
                    ? "bg-[var(--primary-container)] text-white"
                    : "border border-[var(--outline-variant)] text-[var(--on-surface)] hover:border-[var(--primary-container)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 exo-eyebrow text-[var(--on-surface-variant)]">
            Sort by:
            <select className="bg-transparent border-none exo-eyebrow text-[var(--on-surface)] focus:outline-none">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="container-exo">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p) => (
              <StaggerItem key={p.slug}><ProductCard product={p} /></StaggerItem>
            ))}
          </Stagger>

          <div className="mt-16 flex items-center justify-center gap-2">
            <button className="w-9 h-9 grid place-items-center border border-[var(--outline-variant)] rounded-[4px]"><ChevronLeft size={16}/></button>
            {[1, 2, 3].map((n) => (
              <button key={n} className={`w-9 h-9 grid place-items-center rounded-[4px] exo-eyebrow ${
                n === 1 ? "bg-[var(--primary)] text-white" : "border border-[var(--outline-variant)] hover:border-[var(--primary-container)]"
              }`}>{n}</button>
            ))}
            <button className="w-9 h-9 grid place-items-center border border-[var(--outline-variant)] rounded-[4px]"><ChevronRight size={16}/></button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--surface-container)]">
        <div className="container-exo text-center max-w-xl mx-auto">
          <Eyebrow>Join the Inner Circle</Eyebrow>
          <h2 className="exo-h2 mt-4">Taste the Rare &amp; Extraordinary</h2>
          <p className="exo-body-md text-[var(--on-surface-variant)] mt-4">
            Subscribe to receive first access to our limited-season harvests and exclusive pantry curation updates.
          </p>
          <form className="mt-8 flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <ExoInput placeholder="Your Email Address" type="email" containerClassName="flex-1" />
            <ExoButton type="submit" variant="primary">Subscribe</ExoButton>
          </form>
        </div>
      </section>
    </>
  );
}