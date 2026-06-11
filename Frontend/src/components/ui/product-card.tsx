import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { Chip } from "@/components/ui/chip";
import { ExoButton } from "@/components/ui/exo-button";
import { useCart } from "@/lib/cart-store";
import { INR } from "@/lib/whatsapp";
import { toast } from "sonner";
import type { Product } from "@/lib/products";

function badgeVariant(b: Product["badge"]) {
  switch (b) {
    case "RARE IMPORT": return "rare" as const;
    case "PREMIUM": return "premium" as const;
    case "BEST SELLER": return "best" as const;
    case "GIFT SELECTION": return "gift" as const;
    case "NEW": return "new" as const;
    default: return "rare" as const;
  }
}

export function ProductCard({ product, showButton = false }: { product: Product; showButton?: boolean }) {
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);

  const handleAdd = () => {
    add({ slug: product.slug, name: product.name, price: product.price, unit: product.unit, image: product.image });
    toast.success("Added to your cart", { description: product.name });
    open();
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="group exo-card-border bg-[var(--surface-lowest)] rounded-[4px] flex flex-col"
    >
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-square overflow-hidden"
      >
        {product.badge && (
          <div className="absolute left-3 top-3 z-10">
            <Chip variant={badgeVariant(product.badge)}>{product.badge}</Chip>
          </div>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </Link>
      <div className="p-5 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              className="block font-semibold text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors"
            >
              {product.name}
            </Link>
            <div className="exo-eyebrow text-[var(--on-surface-variant)] mt-1">{product.subLabel}</div>
          </div>
          <button
            aria-label="Add to wishlist"
            className="shrink-0 p-1 text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
          >
            <Heart size={18} strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="font-serif text-2xl text-[var(--primary)]">{INR(product.price)}</span>
          <span className="exo-eyebrow text-[var(--on-surface-variant)]">/{product.unit}</span>
        </div>
        {showButton && (
          <ExoButton variant="secondary" size="sm" className="mt-3 w-full" onClick={handleAdd}>
            Add to Cart
          </ExoButton>
        )}
      </div>
    </motion.div>
  );
}