import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, Globe, Leaf, Minus, Plus, ShieldCheck, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Chip } from "@/components/ui/chip";
import { ExoButton } from "@/components/ui/exo-button";
import { ProductCard } from "@/components/ui/product-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { productBySlug, products } from "@/lib/products";
import { useCart } from "@/lib/cart-store";
import { buildSimpleInquiry, INR } from "@/lib/whatsapp";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = productBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    return {
      meta: p
        ? [
            { title: `${p.name} — EXOFRESH` },
            { name: "description", content: p.description },
            { property: "og:title", content: `${p.name} — EXOFRESH` },
            { property: "og:description", content: p.description },
            { property: "og:image", content: p.image },
          ]
        : [{ title: "Product — EXOFRESH" }],
    };
  },
  component: PDP,
  notFoundComponent: () => (
    <div className="container-exo py-32 text-center">
      <h1 className="exo-h2">Product not found</h1>
      <Link to="/products" className="exo-eyebrow text-[var(--primary)] mt-6 inline-block">Back to collection</Link>
    </div>
  ),
});

function PDP() {
  const { product } = Route.useLoaderData();
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  const handleAdd = () => {
    add({ slug: product.slug, name: product.name, price: product.price, unit: product.unit, image: product.image }, qty);
    toast.success("Added to your cart", { description: `${qty} × ${product.name}` });
    open();
  };

  return (
    <>
      <div className="container-exo pt-10 pb-4">
        <nav className="flex items-center gap-2 exo-label text-[var(--on-surface-variant)]">
          <Link to="/" className="hover:text-[var(--primary)]">Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" className="hover:text-[var(--primary)]">Products</Link>
          <ChevronRight size={12} />
          <span className="text-[var(--on-surface)]">{product.name}</span>
        </nav>
      </div>

      <section className="container-exo grid gap-10 lg:gap-16 lg:grid-cols-[1.4fr_1fr] py-8">
        <Reveal>
          <div className="aspect-square w-full overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Chip variant="origin" className="inline-flex items-center gap-1.5"><Globe size={12}/> {product.origin}</Chip>
          <h1 className="font-serif text-4xl lg:text-5xl mt-5 text-[var(--on-surface)] not-italic">{product.name}</h1>
          <p className="exo-body-lg text-[var(--on-surface-variant)] mt-5">{product.description}</p>

          <div className="mt-7 flex items-baseline gap-2">
            <span className="font-serif text-4xl text-[var(--primary)]">{INR(product.price)}.00</span>
            <span className="exo-body-md text-[var(--on-surface-variant)]">/ {product.unit}</span>
          </div>

          <div className="mt-7">
            <div className="exo-eyebrow text-[var(--on-surface-variant)] mb-3">Quantity</div>
            <div className="inline-flex items-center border border-[var(--outline-variant)] rounded-[4px]">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-11 grid place-items-center hover:bg-[var(--surface-container)]"><Minus size={14}/></button>
              <span className="w-14 text-center exo-body-md">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-10 h-11 grid place-items-center hover:bg-[var(--surface-container)]"><Plus size={14}/></button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <ExoButton variant="primary" className="w-full" size="lg" onClick={handleAdd}>Add to Cart</ExoButton>
            <a href={buildSimpleInquiry(product.name)} target="_blank" rel="noreferrer">
              <ExoButton variant="secondary" className="w-full" size="lg">
                <MessageCircle size={16}/> Order Now on WhatsApp
              </ExoButton>
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            {[
              { Icon: Leaf, title: "Vitamins A & C", desc: "Essential nutrients for immunity and glowing skin." },
              { Icon: ShieldCheck, title: "Origin Certified", desc: "Sourced directly from artisanal farms." },
              { Icon: Globe, title: "Freshness Guaranteed", desc: "Cold-chain delivered to preserve peak flavor." },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="flex gap-4 items-start exo-card-border bg-[var(--surface-lowest)] rounded-[4px] p-4">
                <div className="w-10 h-10 rounded-[4px] bg-[var(--surface-container)] grid place-items-center text-[var(--primary)] shrink-0">
                  <Icon size={18} strokeWidth={1.5}/>
                </div>
                <div>
                  <div className="exo-eyebrow text-[var(--on-surface)]">{title}</div>
                  <div className="exo-body-md text-[var(--on-surface-variant)] mt-1">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="container-exo">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--outline-variant)] pb-6">
            <div>
              <h2 className="font-sans font-semibold text-2xl text-[var(--on-surface)]">You may also like</h2>
              <p className="exo-body-md text-[var(--on-surface-variant)] mt-2">Curated pairings for your exotic palate.</p>
            </div>
            <Link to="/products" className="exo-eyebrow text-[var(--on-surface)] underline underline-offset-4">View All</Link>
          </div>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <StaggerItem key={p.slug}><ProductCard product={p} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}