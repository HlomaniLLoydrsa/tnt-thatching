"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

// Icon SVGs — avoids lucide version mismatch
const Icons: Record<string, React.ReactNode> = {
  home: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  wrench: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
  hammer: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 12l-8.5 8.5a2.12 2.12 0 01-3-3L12 9"/><path d="M17.64 15L22 10.64"/><path d="M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 00-3.94-1.64H9l.92.82A6.18 6.18 0 0112 8.4v1.56l2 2h2.47l2.26 1.91"/>
    </svg>
  ),
  building: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/>
    </svg>
  ),
  paintbrush: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18.37 2.63L14 7l-1.59-1.59a2 2 0 00-2.82 0L8 7l9 9 1.59-1.59a2 2 0 000-2.82L17 10l4.37-4.37a2.12 2.12 0 00-3-3z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/>
    </svg>
  ),
  tree: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 14l3-3-3-3M7 14l-3-3 3-3"/><path d="M12 2v20"/><path d="M4.93 10A10 10 0 0012 22a10 10 0 007.07-12"/>
    </svg>
  ),
};

// Category badge colours
const categoryStyles: Record<string, string> = {
  thatching:    "bg-forest/15 text-sage border-forest/20",
  construction: "bg-brown/15 text-brown border-brown/20",
  maintenance:  "bg-sage/20 text-forest border-sage/30",
};

const categoryLabels: Record<string, string> = {
  thatching:    "Thatching",
  construction: "Construction",
  maintenance:  "Maintenance",
};

export default function ServicesPreview() {
  return (
    <section className="py-24 md:py-32 bg-charcoal relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-brown/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="grain-overlay" />

      <div className="section-padding relative z-10">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 max-w-7xl mx-auto">
          <div>
            <AnimateOnScroll variant="fadeUp">
              <span className="section-label text-sage/70">What We Do</span>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fadeUp" delay={0.1}>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-ivory mt-3 leading-tight text-balance">
                Six Services,<br />
                <em className="text-sage not-italic">One Trusted Team</em>
              </h2>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll variant="fadeIn" delay={0.2} className="flex-shrink-0">
            <Link href="/services" className="btn-ghost group">
              All Services
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimateOnScroll>
        </div>

        {/* 3-column grid — 6 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl mx-auto">
          {siteConfig.services.map((service, i) => (
            <AnimateOnScroll key={service.id} variant="fadeUp" delay={0.07 * i}>
              <Link
                href={`/services#${service.id}`}
                className="group flex flex-col h-full relative overflow-hidden bg-charcoal-light border border-ivory/[0.07] hover:border-sage/40 transition-all duration-500 hover:shadow-strong"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden flex-shrink-0">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-transparent" />

                  {/* Category badge on image */}
                  <div className="absolute top-3 left-3">
                    <span className={`font-body text-[10px] font-semibold tracking-[0.15em] uppercase px-2.5 py-1 border backdrop-blur-sm ${categoryStyles[service.category]}`}>
                      {categoryLabels[service.category]}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  {/* Icon */}
                  <div className="w-9 h-9 border border-sage/25 flex items-center justify-center text-sage mb-4 group-hover:bg-sage/10 group-hover:border-sage/50 transition-all duration-300">
                    {Icons[service.icon]}
                  </div>

                  <h3 className="font-display text-lg md:text-xl font-bold text-ivory mb-2 group-hover:text-sage transition-colors duration-300 leading-snug">
                    {service.title}
                  </h3>

                  <p className="font-body text-sm text-ivory/55 leading-relaxed flex-1 mb-5">
                    {service.shortDescription}
                  </p>

                  <span className="inline-flex items-center gap-2 font-body text-xs font-semibold tracking-wide text-sage uppercase group-hover:gap-3 transition-all duration-300">
                    Learn more
                    <ArrowRight size={13} />
                  </span>
                </div>

                {/* Hover accent line */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-sage group-hover:w-full transition-all duration-500" />
              </Link>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimateOnScroll variant="fadeUp" delay={0.15} className="max-w-7xl mx-auto mt-10">
          <div className="border border-ivory/[0.07] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <p className="font-display text-lg text-ivory font-semibold mb-1">Not sure which service you need?</p>
              <p className="font-body text-sm text-ivory/50">Describe your project and we'll guide you.</p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Link href="/quote" className="btn-ghost text-sm py-2.5 group">
                Request a Quote
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent("Hi TNT Thatching! I'd like to find out more about your services.")}`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white font-body font-medium text-sm transition-all duration-300 hover:bg-[#1db954]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
