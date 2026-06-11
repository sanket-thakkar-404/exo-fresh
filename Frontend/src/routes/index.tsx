import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-home.jpg";
import heroImg2 from "@/assets/hampers-hero.jpg";
import heroImg3 from "@/assets/about-banner.jpg";
import storyImg from "@/assets/story-craft.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ExoButton } from "@/components/ui/exo-button";
import { ProductCard } from "@/components/ui/product-card";
import { HamperCard } from "@/components/ui/hamper-card";
import { Marquee } from "@/components/ui/marquee";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { homeHampers, products } from "@/lib/products";
import { Testimonials } from "@/components/sections/testimonials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EXOFRESH — Taste the World's Finest" },
      { name: "description", content: "Raipur's finest exotic fruit and curated hamper boutique. Imported daily, delivered with uncompromising freshness." },
      { property: "og:title", content: "EXOFRESH — Taste the World's Finest" },
      { property: "og:description", content: "Premium imported fruits and curated luxury hampers." },
    ],
  }),
  component: Home,
});

const HIGHLIGHTS = ["mangosteen-thailand", "hass-avocados-mexico", "canary-melon-japan"];
const HERO_SLIDES = [heroImg, heroImg2, heroImg3];

function Home() {
  const highlights = products.filter((p) => HIGHLIGHTS.includes(p.slug));
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.img
              key={slide}
              src={HERO_SLIDES[slide]}
              alt="Exotic produce"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[var(--surface)]" />
        </div>
        <div className="relative container-exo pt-20 pb-24 lg:pt-32 lg:pb-40 min-h-[80vh] flex flex-col justify-end text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Eyebrow tone="light">Raipur's Finest Import Store</Eyebrow>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="exo-display text-white mt-5 max-w-3xl"
          >
            Taste the World's Finest
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="exo-body-lg text-white/85 mt-6 max-w-xl"
          >
            Sourcing the most exquisite produce from the lemon valleys of Japan to the sun-soaked orchards of Iran. Delivered by hand-pickup in Raipur within 24 hours.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="mt-8 flex flex-wrap gap-4">
            <Link to="/products"><ExoButton variant="primary" size="lg">Explore Collection</ExoButton></Link>
            <Link to="/contact"><ExoButton variant="outline-light" size="lg">Contact Us</ExoButton></Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="mt-8 flex flex-wrap gap-3">
            <span className="exo-eyebrow rounded-full bg-white/15 backdrop-blur-sm px-4 py-2 text-white">🌿 Fresh Daily</span>
            <span className="exo-eyebrow rounded-full bg-white/15 backdrop-blur-sm px-4 py-2 text-white">🚚 Free Delivery</span>
          </motion.div>
          {/* slide indicators */}
          <div className="mt-10 flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-1 rounded-full transition-all ${i === slide ? "w-10 bg-white" : "w-5 bg-white/40 hover:bg-white/70"}`}
              />
            ))}
          </div>
        </div>
      </section>

      <Marquee>
        {["Imported Fruits", "Exotic Vegetables", "Premium Dry Fruits", "Custom Hampers", "Imported Fruits", "Artisanal Pantry", "Hand-Picked Daily"].map((t, i) => (
          <span key={i} className="exo-eyebrow text-white whitespace-nowrap">★ {t}</span>
        ))}
      </Marquee>

      {/* PRODUCT HIGHLIGHTS */}
      <section className="section-pad bg-[var(--surface)]">
        <div className="container-exo">
          <Reveal>
            <Eyebrow>Our Collection</Eyebrow>
            <h2 className="exo-h2 mt-4">Fresh From Around the World</h2>
          </Reveal>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <button className="exo-eyebrow rounded-full px-4 py-2 bg-[var(--primary-container)] text-white">All</button>
            <button className="exo-eyebrow rounded-full px-4 py-2 border border-[var(--outline-variant)] hover:border-[var(--primary-container)] transition-colors">Fruits</button>
            <button className="exo-eyebrow rounded-full px-4 py-2 border border-[var(--outline-variant)] hover:border-[var(--primary-container)] transition-colors">Vegetables</button>
            <Link to="/products" className="exo-eyebrow rounded-full px-4 py-2 border border-[var(--outline-variant)] hover:border-[var(--primary-container)] transition-colors ml-auto">View Full Catalog →</Link>
          </div>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((p) => (
              <StaggerItem key={p.slug}><ProductCard product={p} showButton /></StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 text-center">
            <Link to="/products" className="exo-eyebrow text-[var(--primary)] inline-flex items-center gap-2 hover:gap-3 transition-all">
              View All Products <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* HAMPERS */}
      <section className="section-pad bg-[var(--surface-container)]">
        <div className="container-exo">
          <Reveal className="text-center">
            <Eyebrow>By the Bespoke</Eyebrow>
            <h2 className="exo-h2 mt-4">Artisanal Curated Hampers</h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {homeHampers.map((h, i) => (
              <StaggerItem key={i}><HamperCard hamper={h as any} showPrice={false} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* STORY */}
      <section className="section-pad bg-[var(--inverse-surface)] text-white">
        <div className="container-exo grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <Eyebrow tone="light">Our Story</Eyebrow>
            <h2 className="exo-h2 mt-4 text-white">Crafting a Legacy of Excellence in Raipur.</h2>
            <p className="exo-body-lg text-white/75 mt-6">
              EXOFRESH was born out of a passion for the extraordinary. We believe that distance should never be a barrier to experiencing the world's most nutritious and flavorful produce. Our founders personally vet for-source containers to ensure every piece of fruit in one of our hampers nor-cracking standards of color, flavor, and ethical harvesting.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8 max-w-md">
              <div>
                <div className="exo-h2 text-[var(--inverse-primary)]">50+</div>
                <div className="exo-eyebrow text-white/60 mt-1">Artisan Farmers</div>
              </div>
              <div>
                <div className="exo-h2 text-[var(--inverse-primary)]">24h</div>
                <div className="exo-eyebrow text-white/60 mt-1">Delivery</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <img src={storyImg} alt="Artisan hands curating dried fruits" className="w-full aspect-[4/3] object-cover" />
          </Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section-pad bg-[var(--surface)]">
        <div className="container-exo">
          <Reveal className="text-center">
            <h2 className="exo-h2">The Exofresh Gallery</h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 md:grid-cols-3">
            {[gallery1, gallery2, gallery3].map((src, i) => (
              <StaggerItem key={i}>
                <div className="aspect-square overflow-hidden">
                  <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SOCIAL */}
      <section className="pb-16 bg-[var(--surface)]">
        <div className="container-exo text-center">
          <Eyebrow>Follow the Journey @exofresh</Eyebrow>
          <p className="exo-body-md text-[var(--on-surface-variant)] mt-2">Daily fresh arrivals and behind-the-scenes from our feed.</p>
        </div>
        <div className="mt-8 flex gap-2 overflow-x-auto px-4 lg:px-20 pb-2">
          {[gallery1, gallery3, gallery2, gallery1, gallery3, gallery2].map((src, i) => (
            <div key={i} className="shrink-0 w-44 aspect-square overflow-hidden">
              <img src={src} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      <Testimonials />

      {/* CTA BANNER */}
      <section className="bg-[var(--primary-container)] text-white py-20 lg:py-28">
        <div className="container-exo text-center max-w-2xl mx-auto">
          <Eyebrow tone="light">Experience the Extraordinary</Eyebrow>
          <h2 className="exo-h1 text-white mt-5">Experience the Exofresh Difference</h2>
          <p className="exo-body-lg text-white/80 mt-5">
            Ready to taste the extraordinary? Shop our daily arrivals and experience luxury delivered.
          </p>
          <div className="mt-8 inline-flex">
            <Link to="/products"><ExoButton variant="outline-light">Shop Now</ExoButton></Link>
          </div>
        </div>
      </section>
    </>
  );
}
