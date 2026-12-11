"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

type FAQItem = typeof siteConfig.faq[0];

function AccordionItem({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className={`border-b border-sage/15 last:border-b-0 transition-colors ${isOpen ? "bg-forest/[0.03]" : ""}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-6 py-5 px-6 text-left group hover:bg-forest/[0.025] transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <span className={`font-display text-base md:text-lg font-semibold leading-snug transition-colors duration-300 ${isOpen ? "text-forest" : "text-charcoal group-hover:text-forest"}`}>
          {item.question}
        </span>
        <div className={`flex-shrink-0 w-7 h-7 border flex items-center justify-center transition-all duration-300 ${isOpen ? "border-forest bg-forest text-ivory rotate-180" : "border-sage/40 text-sage group-hover:border-forest/40 group-hover:text-forest"}`}>
          <ChevronDown size={16} />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-1">
              <p className="font-body text-sm md:text-base text-charcoal/65 leading-relaxed">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const categoryLabels: Record<string, string> = {
  general: "General",
  installation: "Installation",
  pricing: "Pricing",
  maintenance: "Maintenance",
};

export default function FAQPage() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = ["all", ...Array.from(new Set(siteConfig.faq.map((f) => f.category)))];
  const filtered = activeCategory === "all" ? siteConfig.faq : siteConfig.faq.filter((f) => f.category === activeCategory);

  const toggle = (id: number) => setOpenId((current) => (current === id ? null : id));

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/project-6.jpg"
            alt="FAQ background"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-forest/80" />
        </div>
        <div className="grain-overlay opacity-30" />

        <div className="relative z-10 section-padding max-w-5xl mx-auto text-center">
          <AnimateOnScroll variant="fadeUp">
            <span className="section-label text-sage/70">Got Questions?</span>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.1}>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ivory mt-4 mb-6 leading-tight text-balance">
              Frequently Asked Questions
            </h1>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.2}>
            <p className="font-body text-base md:text-lg text-ivory/70 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about thatching. If you can&rsquo;t find your answer here,
              reach out and we&rsquo;ll be happy to help.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.25}>
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-forest/8 border border-forest/20">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-forest"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
              <span className="font-body text-xs text-forest font-medium">Can&rsquo;t find your answer? WhatsApp us on {siteConfig.contact.phone}</span>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* FAQ body */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="section-padding max-w-4xl mx-auto">

          {/* Category filter */}
          <AnimateOnScroll variant="fadeUp" className="mb-10">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-body text-xs font-semibold tracking-[0.15em] uppercase px-4 py-2 border transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-forest text-ivory border-forest"
                      : "bg-transparent text-charcoal/60 border-sage/20 hover:border-forest/40 hover:text-forest"
                  }`}
                >
                  {cat === "all" ? "All Questions" : categoryLabels[cat] || cat}
                </button>
              ))}
            </div>
          </AnimateOnScroll>

          {/* Accordion */}
          <AnimateOnScroll variant="fadeUp" delay={0.1}>
            <div className="bg-white border border-sage/20 shadow-soft overflow-hidden">
              <AnimatePresence>
                {filtered.map((item) => (
                  <AccordionItem
                    key={item.id}
                    item={item}
                    isOpen={openId === item.id}
                    onToggle={() => toggle(item.id)}
                  />
                ))}
              </AnimatePresence>
            </div>
          </AnimateOnScroll>

          {/* CTA */}
          <AnimateOnScroll variant="fadeUp" delay={0.2} className="mt-14">
            <div className="bg-forest/5 border border-forest/15 p-8 md:p-10 text-center">
              <div className="w-12 h-12 bg-forest/10 border border-forest/20 flex items-center justify-center mx-auto mb-4">
                <MessageCircle size={22} className="text-forest" />
              </div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-charcoal mb-3">
                Still have a question?
              </h3>
              <p className="font-body text-sm text-charcoal/60 leading-relaxed mb-6 max-w-md mx-auto">
                Our team is ready to help. WhatsApp us on{" "}
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g,"")}`} className="text-forest font-semibold">{siteConfig.contact.phone}</a>{" "}
                for a quick response, or submit a quotation request online.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                    "Hi TNT Thatching! I have a question about your thatching services."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-body font-medium text-sm tracking-wide transition-all duration-300 hover:bg-[#1db954]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
                <Link href="/quote" className="btn-secondary group">
                  Request a Quote
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
