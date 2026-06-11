import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { Mail, MapPin, Phone, Send, Truck } from "lucide-react";
import contactHero from "@/assets/contact-hero.jpg";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ExoButton } from "@/components/ui/exo-button";
import { ExoInput, ExoTextarea } from "@/components/ui/exo-input";
import { buildWhatsAppInquiryURL, type InquiryForm } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Get in Touch — EXOFRESH Concierge" },
      { name: "description", content: "Reach our concierge for bespoke orders, corporate gifting and wholesale inquiries." },
      { property: "og:title", content: "EXOFRESH — Contact" },
      { property: "og:description", content: "Sourcing nature's best from across the globe." },
      { property: "og:image", content: contactHero },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<InquiryForm>();

  const onSubmit = (data: InquiryForm) => {
    window.open(buildWhatsAppInquiryURL(data), "_blank");
  };

  return (
    <>
      <section className="relative">
        <div className="absolute inset-0">
          <img src={contactHero} alt="Tropical produce composition" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[var(--surface)]"/>
        </div>
        <div className="relative container-exo py-24 lg:py-32 text-center text-white min-h-[50vh] flex flex-col items-center justify-center">
          <Eyebrow tone="light">Exotic Origins</Eyebrow>
          <h1 className="exo-display text-white mt-4">Get in Touch</h1>
          <p className="exo-body-lg text-white/85 mt-5 max-w-lg">Sourcing nature's best from across the globe.</p>
        </div>
      </section>

      <section className="section-pad bg-[var(--surface)]">
        <div className="container-exo grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-serif text-3xl text-[var(--secondary)]">Reach Our Concierge</h2>
            <div className="mt-8 flex flex-col gap-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-[var(--outline-variant)] rounded-[4px] grid place-items-center text-[var(--primary)] shrink-0"><MapPin size={16} strokeWidth={1.5}/></div>
                <div>
                  <div className="exo-eyebrow text-[var(--primary)]">Address</div>
                  <p className="exo-body-md text-[var(--on-surface)] mt-1">
                    Shop No.16–17, A Block, Omaya Plaza, Omaya Garden,<br/>Near Fundahar Chowk, VIP Road, Rajpur,<br/>Raipur, Chhattisgarh 492001
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-[var(--outline-variant)] rounded-[4px] grid place-items-center text-[var(--primary)] shrink-0"><Phone size={16} strokeWidth={1.5}/></div>
                <div>
                  <div className="exo-eyebrow text-[var(--primary)]">Phone</div>
                  <p className="exo-body-md mt-1">+91 91099–10999 (WhatsApp)</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-[var(--outline-variant)] rounded-[4px] grid place-items-center text-[var(--primary)] shrink-0"><Mail size={16} strokeWidth={1.5}/></div>
                <div>
                  <div className="exo-eyebrow text-[var(--primary)]">Email</div>
                  <p className="exo-body-md mt-1">hello@exofresh.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-[var(--outline-variant)] rounded-[4px] grid place-items-center text-[var(--primary)] shrink-0"><Truck size={16} strokeWidth={1.5}/></div>
                <div>
                  <div className="exo-eyebrow text-[var(--primary)]">Delivery</div>
                  <p className="exo-body-md mt-1">Free delivery within 5km on orders above ₹10,000.</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="exo-card-border bg-[var(--surface-lowest)] rounded-[4px] p-8 lg:p-10 flex flex-col gap-5">
            <h2 className="font-serif text-3xl text-[var(--secondary)]">Send an Inquiry</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <ExoInput label="Name" placeholder="John Doe" {...register("name", { required: true, maxLength: 100 })} aria-invalid={!!errors.name}/>
              <ExoInput label="Phone" placeholder="+91" {...register("phone", { required: true, maxLength: 20 })} aria-invalid={!!errors.phone}/>
            </div>
            <ExoInput label="Email" type="email" placeholder="hello@company.com" {...register("email", { maxLength: 255 })}/>
            <ExoTextarea label="Message" placeholder="Tell us about your requirements..." rows={5} {...register("message", { required: true, maxLength: 1000 })} aria-invalid={!!errors.message}/>
            <div className="self-start mt-2">
              <ExoButton type="submit" variant="primary"><Send size={14}/> Send on WhatsApp</ExoButton>
            </div>
          </form>
        </div>
      </section>

      <section className="pb-20 bg-[var(--surface)]">
        <div className="container-exo">
          <div className="relative aspect-[16/7] bg-[var(--surface-high)] rounded-[4px] overflow-hidden">
            <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: "linear-gradient(45deg, transparent 49%, var(--outline) 50%, transparent 51%), linear-gradient(-45deg, transparent 49%, var(--outline) 50%, transparent 51%)",
              backgroundSize: "60px 60px"
            }}/>
            <div className="absolute inset-0 grid place-items-center">
              <div className="w-14 h-14 rounded-[4px] bg-[var(--primary-container)] grid place-items-center text-white shadow-signature">
                <MapPin size={22} strokeWidth={1.5}/>
              </div>
            </div>
            <div className="absolute bottom-6 left-6 bg-[var(--surface-lowest)] rounded-[4px] p-5 max-w-xs">
              <div className="exo-eyebrow text-[var(--primary)]">Our Boutique</div>
              <p className="exo-body-md mt-2 text-[var(--on-surface)]">Omaya Plaza, VIP Road, Raipur</p>
              <a href="https://maps.google.com/?q=Omaya+Plaza+Raipur" target="_blank" rel="noreferrer" className="exo-eyebrow text-[var(--secondary)] mt-3 inline-block">Get Directions ↗</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}