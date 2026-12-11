"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function CallToAction() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden bg-forest">
      {/* Background image with strong overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/project-10.jpg"
          alt="Thatching craftsmanship"
          fill
          className="object-cover object-center opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest/70" />
      </div>

      {/* Grain overlay */}
      <div className="grain-overlay opacity-30" />

      {/* Decorative diagonal lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute -top-20 -right-20 w-96 h-96 text-sage/5 rotate-12" viewBox="0 0 400 400" fill="none">
          {[...Array(8)].map((_, i) => (
            <line key={i} x1={i * 50} y1="0" x2={i * 50 + 400} y2="400" stroke="currentColor" strokeWidth="1" />
          ))}
        </svg>
      </div>

      <div className="relative z-10 section-padding max-w-4xl mx-auto text-center">
        <AnimateOnScroll variant="fadeUp">
          <span className="section-label text-sage/70">Start Your Project</span>
        </AnimateOnScroll>

        <AnimateOnScroll variant="fadeUp" delay={0.1}>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-ivory mt-4 mb-6 leading-tight text-balance">
            Ready to Transform<br />
            Your Property?
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll variant="fadeUp" delay={0.2}>
          <p className="font-body text-base md:text-lg text-ivory/70 leading-relaxed mb-10 max-w-2xl mx-auto text-balance">
            Whether you need quality thatching grass supplied or a complete professional
            installation, we are ready to bring your vision to life. Get in touch for
            a no-obligation quote.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll variant="fadeUp" delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/quote" className="btn-primary group">
              Request a Free Quote
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                "Hi! I'd like to find out more about TNT Thatching's services."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#25D366] text-white font-body font-medium text-sm tracking-wide transition-all duration-300 hover:bg-[#1db954] hover:shadow-medium"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
