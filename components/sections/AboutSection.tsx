"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { siteConfig } from "@/lib/config";

const features = [
  "Thatch Roof Installation",
  "Thatch Roof Repairs",
  "House Renovations",
  "Demolition & Rebuilding",
  "Painting Services",
  "Tree Felling",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-ivory">
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">

          {/* Image side */}
          <AnimateOnScroll variant="slideLeft" className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="relative h-[420px] md:h-[520px] overflow-hidden">
                <Image
                  src="/images/project-7.jpg"
                  alt="TNT Thatching craftsmen at work"
                  fill
                  className="object-cover object-center hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
              </div>
              {/* Floating accent image */}
              <div className="absolute -top-6 -right-6 w-36 h-36 md:w-44 md:h-44 overflow-hidden border-4 border-ivory shadow-strong hidden sm:block">
                <Image
                  src="/images/project-5.jpg"
                  alt="Thatched roof detail"
                  fill
                  className="object-cover"
                  sizes="176px"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-sage/20 -z-10" />
            </div>
          </AnimateOnScroll>

          {/* Text side */}
          <div className="order-1 lg:order-2 flex flex-col gap-6">
            <AnimateOnScroll variant="fadeUp" delay={0.1}>
              <span className="section-label">Who We Are</span>
            </AnimateOnScroll>

            <AnimateOnScroll variant="fadeUp" delay={0.2}>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight text-balance">
                Where Natural Craft Meets{" "}
                <em className="text-forest not-italic">Lasting Excellence</em>
              </h2>
            </AnimateOnScroll>

            <AnimateOnScroll variant="fadeUp" delay={0.3}>
              <div className="divider" />
            </AnimateOnScroll>

            <AnimateOnScroll variant="fadeUp" delay={0.4}>
              <p className="font-body text-base text-charcoal/70 leading-relaxed">
                TNT Thatching brings skill, care and a passion for quality to every project.
                Whether you need a new thatched roof installed, repairs carried out, your home
                renovated, or your property maintained — we bring the same commitment to
                craftsmanship that defines everything we do.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll variant="fadeUp" delay={0.5}>
              <p className="font-body text-base text-charcoal/70 leading-relaxed">
                From a single call or WhatsApp message, we handle the entire project
                professionally — on time and to a high standard. Contact us on{" "}
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="text-forest font-semibold hover:underline"
                >
                  {siteConfig.contact.phone}
                </a>{" "}
                to discuss your project.
              </p>
            </AnimateOnScroll>

            {/* Service feature tags */}
            <AnimateOnScroll variant="fadeUp" delay={0.55}>
              <div className="flex flex-wrap gap-2 my-1">
                {features.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block font-body text-xs font-medium tracking-wide px-3 py-1.5 bg-forest/8 border border-forest/20 text-forest"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll variant="fadeUp" delay={0.6}>
              <div className="flex flex-wrap gap-3 mt-2">
                <Link href="/services" className="btn-primary group">
                  Our Services
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent("Hi TNT Thatching! I'd like to find out more about your services.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-body font-medium text-sm transition-all duration-300 hover:bg-[#1db954]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </AnimateOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
}
