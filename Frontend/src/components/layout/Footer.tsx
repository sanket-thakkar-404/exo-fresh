import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Phone, MapPin, Share2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--inverse-surface)] text-[var(--inverse-on-surface)]">
      <div className="container-exo py-16 lg:py-24 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 max-w-xs">
          <div className="exo-logo text-3xl text-white">EXOFRESH</div>
          <p className="exo-body-md text-white/70">
            Curating the world's most exceptional produce for the discerning palate. From exotic origins to your doorstep.
          </p>
          <div className="flex gap-3 pt-2">
            <a href="#" aria-label="Instagram" className="w-9 h-9 border border-white/20 rounded-[4px] grid place-items-center hover:border-[var(--inverse-primary)] transition-colors">
              <Instagram size={16} strokeWidth={1.5} />
            </a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 border border-white/20 rounded-[4px] grid place-items-center hover:border-[var(--inverse-primary)] transition-colors">
              <Facebook size={16} strokeWidth={1.5} />
            </a>
            <a href="#" aria-label="Share" className="w-9 h-9 border border-white/20 rounded-[4px] grid place-items-center hover:border-[var(--inverse-primary)] transition-colors">
              <Share2 size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="exo-eyebrow text-[var(--inverse-primary)]">Brand</div>
          <Link to="/about" className="exo-body-md hover:text-[var(--inverse-primary)]">Our Story</Link>
          <Link to="/about" className="exo-body-md hover:text-[var(--inverse-primary)]">Sourcing</Link>
          <Link to="/about" className="exo-body-md hover:text-[var(--inverse-primary)]">Sustainability</Link>
          <Link to="/hampers" className="exo-body-md hover:text-[var(--inverse-primary)]">Artisans</Link>
        </div>

        <div className="flex flex-col gap-3">
          <div className="exo-eyebrow text-[var(--inverse-primary)]">Quick Links</div>
          <Link to="/products" className="exo-body-md hover:text-[var(--inverse-primary)]">The Collection</Link>
          <Link to="/hampers" className="exo-body-md hover:text-[var(--inverse-primary)]">Bespoke Hampers</Link>
          <Link to="/portfolio" className="exo-body-md hover:text-[var(--inverse-primary)]">Corporate Gifting</Link>
          <Link to="/contact" className="exo-body-md hover:text-[var(--inverse-primary)]">Contact</Link>
        </div>

        <div className="flex flex-col gap-3">
          <div className="exo-eyebrow text-[var(--inverse-primary)]">Contact</div>
          <div className="flex items-start gap-2 exo-body-md">
            <MapPin size={16} strokeWidth={1.5} className="mt-1 shrink-0" />
            <span>12th Floor, The Pavilion, Business District, MH 400013</span>
          </div>
          <div className="flex items-center gap-2 exo-body-md">
            <Mail size={16} strokeWidth={1.5} />
            <a href="mailto:concierge@exofresh.com">concierge@exofresh.com</a>
          </div>
          <div className="flex items-center gap-2 exo-body-md">
            <Phone size={16} strokeWidth={1.5} />
            <a href="tel:+919820012345">+91 98200 12345</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-exo py-5 flex flex-col sm:flex-row items-center justify-between gap-3 exo-label text-white/60">
          <span>© 2024 EXOFRESH. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}