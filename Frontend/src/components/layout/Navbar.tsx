import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";
import logo from "@/assets/exofresh.webp"

const NAV = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/hampers", label: "Hampers" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const count = useCart((s) => s.items.reduce((a, i) => a + i.quantity, 0));
  const openCart = useCart((s) => s.open);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-[var(--outline-variant)]"
          : "bg-white/70 backdrop-blur-md border-b border-transparent",
      )}
    >
      <div className="container-exo flex items-center justify-between h-16 lg:h-20">
        <div className="flex items-center gap-3">
          <div>
            <img className="h-10 w-12 lg:w-20 lg:h-15" src={logo} alt="" />
          </div>
          <Link to="/" className="exo-logo text-2xl text-[var(--primary)]">
            EXOFRESH
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => {
            const isActive =
              item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "exo-eyebrow transition-colors relative py-1",
                  isActive
                    ? "text-[var(--primary)]"
                    : "text-[var(--on-surface)] hover:text-[var(--primary)]",
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-0.5 left-0 right-0 h-px bg-[var(--primary)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={openCart}
            aria-label="Open cart"
            className="relative p-2 text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--secondary-container)] text-[var(--on-secondary-container)] text-[10px] font-semibold flex items-center justify-center"
              >
                {count}
              </motion.span>
            )}
          </button>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex exo-btn rounded-full px-5 h-9 items-center bg-[var(--primary-container)] text-white hover:bg-[var(--primary)] transition-colors"
          >
            WhatsApp
          </a>
          <button
            className="lg:hidden p-2 text-[var(--on-surface)]"
            onClick={() => setMobileOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white border-t border-[var(--outline-variant)]"
          >
            <nav className="container-exo py-6 flex flex-col gap-4">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="exo-eyebrow py-2 text-[var(--on-surface)] hover:text-[var(--primary)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}