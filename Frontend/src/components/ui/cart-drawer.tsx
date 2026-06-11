import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { ExoButton } from "@/components/ui/exo-button";
import { INR } from "@/lib/whatsapp";

export function CartDrawer() {
  const { items, isOpen, close, setQty, remove, subtotal } = useCart();
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[420px] bg-[var(--surface-lowest)] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-[var(--outline-variant)]">
              <h2 className="font-serif text-2xl">Your Cart</h2>
              <button onClick={close} aria-label="Close cart" className="p-1">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 text-[var(--on-surface-variant)]">
                  <p className="exo-body-md">Your cart is empty.</p>
                  <Link to="/products" onClick={close} className="exo-eyebrow text-[var(--primary)] underline">
                    Browse the collection
                  </Link>
                </div>
              ) : (
                items.map((i) => (
                  <div key={i.slug} className="flex gap-3 pb-4 border-b border-[var(--outline-variant)]">
                    <img src={i.image} alt={i.name} className="w-20 h-20 object-cover rounded-[2px]" />
                    <div className="flex-1 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold text-[var(--on-surface)]">{i.name}</div>
                        <button onClick={() => remove(i.slug)} aria-label="Remove" className="text-[var(--on-surface-variant)]">
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="exo-eyebrow text-[var(--on-surface-variant)]">{INR(i.price)} / {i.unit}</div>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center border border-[var(--outline-variant)] rounded-[4px]">
                          <button onClick={() => setQty(i.slug, i.quantity - 1)} className="px-2 py-1"><Minus size={14}/></button>
                          <span className="px-3 exo-body-md">{i.quantity}</span>
                          <button onClick={() => setQty(i.slug, i.quantity + 1)} className="px-2 py-1"><Plus size={14}/></button>
                        </div>
                        <div className="font-serif text-[var(--primary)]">{INR(i.price * i.quantity)}</div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-[var(--outline-variant)] flex flex-col gap-4">
                <div className="flex items-baseline justify-between">
                  <span className="exo-eyebrow text-[var(--on-surface-variant)]">Subtotal</span>
                  <span className="font-serif text-2xl text-[var(--primary)]">{INR(subtotal())}</span>
                </div>
                <Link to="/checkout" onClick={close}>
                  <ExoButton variant="primary" className="w-full">Proceed to Checkout</ExoButton>
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}