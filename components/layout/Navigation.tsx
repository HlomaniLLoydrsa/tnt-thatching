"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import { siteConfig } from "@/lib/config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock scroll when mobile menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const logoColor = isHome && !scrolled ? "text-ivory" : "text-forest";
  const linkColor = isHome && !scrolled ? "text-ivory/90 hover:text-ivory" : "text-charcoal/80 hover:text-charcoal";
  const ctaStyle = isHome && !scrolled
    ? "border-ivory/50 text-ivory hover:bg-ivory hover:text-forest"
    : "border-forest text-forest hover:bg-forest hover:text-ivory";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome ? "nav-scrolled" : "bg-transparent"
        }`}
      >
        <nav
          className="section-padding flex items-center justify-between"
          style={{ height: "var(--nav-height)" }}
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className={`flex flex-col leading-none transition-colors duration-300 ${logoColor}`}
            aria-label="TNT Thatching — Home"
          >
            <span className="font-display text-2xl font-bold tracking-tight">TNT</span>
            <span className="font-body text-[9px] font-semibold tracking-[0.3em] uppercase opacity-70 mt-0.5">
              Thatching
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`font-body text-sm font-medium tracking-wide transition-colors duration-300 link-underline ${linkColor} ${
                      active ? "nav-link-active" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/quote"
              className={`font-body text-sm font-medium tracking-wide px-5 py-2.5 border transition-all duration-300 ${ctaStyle}`}
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 transition-colors duration-300 ${logoColor}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-charcoal/60 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-full bg-ivory flex flex-col md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            >
              {/* Panel header */}
              <div className="flex items-center justify-between px-8 pt-6 pb-4 border-b border-sage/20">
                <div>
                  <span className="font-display text-xl font-bold text-forest">TNT</span>
                  <span className="font-body text-[9px] block font-semibold tracking-[0.3em] uppercase text-brown mt-0.5">
                    Thatching
                  </span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 text-charcoal/60 hover:text-charcoal transition-colors"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 px-8 pt-8 pb-6">
                <ul className="space-y-2" role="list">
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.07 }}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center justify-between py-3 font-body text-base font-medium border-b border-sage/15 transition-colors ${
                          pathname === link.href
                            ? "text-forest"
                            : "text-charcoal/80 hover:text-forest"
                        }`}
                      >
                        {link.label}
                        <ChevronRight size={16} className="text-sage" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  className="mt-8"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Link
                    href="/quote"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-forest text-ivory font-body font-medium text-sm tracking-wide transition-all duration-300 hover:bg-forest-light"
                  >
                    Request a Quote
                    <ChevronRight size={16} />
                  </Link>
                </motion.div>
              </nav>

              {/* Bottom contact */}
              <div className="px-8 py-6 bg-forest/5 border-t border-sage/20">
                <p className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-brown mb-3">
                  Get in Touch
                </p>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-charcoal/70 hover:text-forest transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#25D366]/15 flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <span className="font-body text-sm">Chat on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
