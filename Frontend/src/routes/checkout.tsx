import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { ArrowRight, Truck } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ExoButton } from "@/components/ui/exo-button";
import { ExoInput, ExoTextarea } from "@/components/ui/exo-input";
import { useCart } from "@/lib/cart-store";
import { buildWhatsAppOrderURL, INR, type OrderForm } from "@/lib/whatsapp";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Secure Checkout — EXOFRESH" },
      { name: "description", content: "Finalize your EXOFRESH selection. Order via WhatsApp with hand-picked quality assured." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const items = useCart((s) => s.items);
  const subtotal = useCart((s) => s.subtotal());
  const { register, handleSubmit, formState: { errors, isValid } } = useForm<OrderForm>({ mode: "onChange" });

  const onSubmit = (data: OrderForm) => {
    if (items.length === 0) return;
    window.open(buildWhatsAppOrderURL(items, data), "_blank");
  };

  return (
    <section className="section-pad bg-[var(--surface)]">
      <div className="container-exo">
        <Eyebrow>Secure Checkout</Eyebrow>
        <h1 className="exo-h1 mt-4 not-italic">Finalize Your Selection</h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          {/* Order Summary */}
          <div>
            <div className="exo-card-border bg-[var(--surface-lowest)] rounded-[4px] p-7">
              <h2 className="font-serif text-3xl text-[var(--secondary)] pb-5 border-b border-[var(--outline-variant)]">Order Summary</h2>

              {items.length === 0 ? (
                <div className="py-12 text-center text-[var(--on-surface-variant)]">
                  <p className="exo-body-md">Your cart is empty.</p>
                  <Link to="/products" className="exo-eyebrow text-[var(--primary)] underline mt-3 inline-block">Browse the collection</Link>
                </div>
              ) : (
                <div className="py-5 flex flex-col gap-5">
                  {items.map((i) => (
                    <div key={i.slug} className="flex gap-4 items-center">
                      <img src={i.image} alt={i.name} className="w-16 h-16 object-cover rounded-[2px]"/>
                      <div className="flex-1">
                        <div className="font-semibold text-[var(--on-surface)]">{i.name}</div>
                        <div className="exo-label text-[var(--on-surface-variant)] mt-1">Qty: {i.quantity} × {i.unit}</div>
                      </div>
                      <div className="font-serif text-[var(--secondary)] text-lg">{INR(i.price * i.quantity)}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-[var(--outline-variant)] pt-5 flex flex-col gap-3">
                <div className="flex justify-between exo-body-md">
                  <span>Subtotal</span><span>{INR(subtotal)}</span>
                </div>
                <div className="flex justify-between exo-body-md">
                  <span>Delivery</span><span className="text-[var(--primary)] font-semibold">FREE</span>
                </div>
                <div className="bg-[var(--surface-container)] rounded-[4px] p-3 flex items-center gap-2 exo-label text-[var(--on-surface-variant)]">
                  <Truck size={14}/> Free delivery within 5km on orders above ₹10,000.
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[var(--outline-variant)] flex items-baseline justify-between">
                <span className="font-serif text-2xl">Total</span>
                <span className="font-serif text-3xl text-[var(--secondary)]">{INR(subtotal)}</span>
              </div>
            </div>

            <blockquote className="mt-6 border-l-2 border-[var(--primary)] bg-[var(--surface-container)] rounded-r-[4px] p-5">
              <p className="font-serif italic text-[var(--on-surface)]">
                "Your selection represents the pinnacle of seasonal harvest. We ensure hand-picked quality for every shipment."
              </p>
            </blockquote>
          </div>

          {/* Delivery Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <ExoInput label="Full Name" placeholder="Enter your name" {...register("name", { required: true, maxLength: 100 })} aria-invalid={!!errors.name}/>
              <ExoInput label="Phone Number" placeholder="+91 00000 00000" {...register("phone", { required: true, maxLength: 20 })} aria-invalid={!!errors.phone}/>
            </div>
            <ExoTextarea label="Delivery Address" placeholder="Street, Apartment, Landmark" rows={3} {...register("address", { required: true, maxLength: 500 })} aria-invalid={!!errors.address}/>
            <div className="grid sm:grid-cols-2 gap-5">
              <ExoInput label="Pincode" placeholder="6-digit code" maxLength={6} {...register("pincode", { required: true, pattern: /^\d{6}$/ })} aria-invalid={!!errors.pincode}/>
              <ExoInput label="Special Instructions" placeholder="Gift note or delivery timing" {...register("notes", { maxLength: 300 })}/>
            </div>
            <ExoButton type="submit" variant="primary" size="lg" className="w-full mt-4" disabled={items.length === 0 || !isValid}>
              Place Order via WhatsApp <ArrowRight size={16}/>
            </ExoButton>
            <p className="exo-label text-[var(--on-surface-variant)] text-center">
              By clicking, you will be redirected to WhatsApp to confirm your details.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}