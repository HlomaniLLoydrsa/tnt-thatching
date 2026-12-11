import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
  title: `Services | ${siteConfig.name}`,
  description:
    "TNT Thatching offers thatch roof installation, repairs, house renovations, demolition & rebuilding, painting and tree felling. Call 063 461 9644.",
};

// Inline SVG icons — no lucide version dependency
const Icons: Record<string, React.ReactNode> = {
  home: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  wrench: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>,
  hammer: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 12l-8.5 8.5a2.12 2.12 0 01-3-3L12 9"/><path d="M17.64 15L22 10.64"/><path d="M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 00-3.94-1.64H9l.92.82A6.18 6.18 0 0112 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>,
  building: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/></svg>,
  paintbrush: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18.37 2.63L14 7l-1.59-1.59a2 2 0 00-2.82 0L8 7l9 9 1.59-1.59a2 2 0 000-2.82L17 10l4.37-4.37a2.12 2.12 0 00-3-3z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>,
  tree: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 14l3-3-3-3M7 14l-3-3 3-3"/><path d="M12 2v20"/><path d="M4.93 10A10 10 0 0012 22a10 10 0 007.07-12"/></svg>,
};

const categoryAccent: Record<string, string> = {
  thatching:    "border-forest text-forest bg-forest/5",
  construction: "border-brown text-brown bg-brown/5",
  maintenance:  "border-sage text-sage bg-sage/10",
};

export default function ServicesPage() {
  return (
    <>
      {/* ── PAGE HERO ──────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/project-7.jpg" alt="Thatching services" fill className="object-cover opacity-20" sizes="100vw" priority />
          <div className="absolute inset-0 bg-forest/80" />
        </div>
        <div className="grain-overlay opacity-30" />
        <div className="relative z-10 section-padding max-w-5xl mx-auto text-center">
          <AnimateOnScroll variant="fadeUp">
            <span className="section-label text-sage/70">What We Offer</span>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.1}>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ivory mt-4 mb-5 leading-tight text-balance">
              Our Services
            </h1>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.2}>
            <p className="font-body text-base md:text-lg text-ivory/70 max-w-2xl mx-auto leading-relaxed">
              Six professional services — from thatching and construction through to painting
              and tree felling. One trusted team for your entire project.
            </p>
          </AnimateOnScroll>
          {/* Quick phone CTA */}
          <AnimateOnScroll variant="fadeUp" delay={0.3}>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 px-6 py-3 border border-ivory/30 text-ivory font-body text-sm font-medium hover:bg-ivory/10 transition-colors"
              >
                <Phone size={15} />
                {siteConfig.contact.phone}
              </a>
              <Link href="/quote" className="btn-primary group">
                Request a Quote
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
        <div className="absolute bottom-0 left-0 w-24 h-24 border-l-2 border-b-2 border-sage/20" />
        <div className="absolute top-24 right-10 w-16 h-16 border-t-2 border-r-2 border-sage/20" />
      </section>

      {/* ── SERVICES BY CATEGORY ───────────────────────────── */}
      {siteConfig.serviceCategories.map((cat, catIdx) => {
        const catServices = siteConfig.services.filter((s) => s.category === cat.id);
        return (
          <section
            key={cat.id}
            className={`py-20 md:py-28 ${catIdx % 2 === 0 ? "bg-ivory" : "bg-ivory-dark"}`}
          >
            <div className="section-padding max-w-7xl mx-auto">
              {/* Category header */}
              <AnimateOnScroll variant="fadeUp" className="mb-12 md:mb-16">
                <div className="flex items-center gap-4 mb-3">
                  <div className="divider" />
                  <span className={`font-body text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1 border ${categoryAccent[cat.id]}`}>
                    {cat.label}
                  </span>
                </div>
                <p className="font-body text-sm text-charcoal/55 max-w-sm">{cat.description}</p>
              </AnimateOnScroll>

              {/* Services in this category */}
              <div className="space-y-20 md:space-y-28">
                {catServices.map((service, i) => (
                  <div
                    key={service.id}
                    id={service.id}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
                  >
                    {/* Image */}
                    <AnimateOnScroll
                      variant={i % 2 === 0 ? "slideLeft" : "slideRight"}
                      className={i % 2 !== 0 ? "lg:order-2" : ""}
                    >
                      <div className="relative h-72 md:h-88 overflow-hidden">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent" />
                        <div className="absolute top-4 left-4 w-10 h-10 bg-forest flex items-center justify-center">
                          <span className="font-body text-xs font-bold text-ivory">
                            {String(siteConfig.services.indexOf(service) + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    </AnimateOnScroll>

                    {/* Content */}
                    <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                      <AnimateOnScroll variant="fadeUp" delay={0.1}>
                        <div className="flex items-center gap-3 mb-5">
                          <div className="w-12 h-12 border border-forest/20 bg-forest/5 flex items-center justify-center text-forest">
                            {Icons[service.icon]}
                          </div>
                          <span className={`font-body text-xs font-semibold tracking-[0.18em] uppercase px-2.5 py-1 border ${categoryAccent[service.category]}`}>
                            {cat.label}
                          </span>
                        </div>
                      </AnimateOnScroll>

                      <AnimateOnScroll variant="fadeUp" delay={0.15}>
                        <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-charcoal mb-4 leading-tight">
                          {service.title}
                        </h2>
                      </AnimateOnScroll>

                      <AnimateOnScroll variant="fadeUp" delay={0.2}>
                        <div className="divider mb-5" />
                        <p className="font-body text-base text-charcoal/65 leading-relaxed mb-6">
                          {service.description}
                        </p>
                      </AnimateOnScroll>

                      <AnimateOnScroll variant="fadeUp" delay={0.25}>
                        <ul className="space-y-3 mb-8">
                          {["Professional, experienced team", "Quality workmanship on every job", "Contact us to discuss your specific requirements"].map((pt) => (
                            <li key={pt} className="flex items-start gap-3">
                              <CheckCircle2 size={15} className="text-forest mt-0.5 flex-shrink-0" />
                              <span className="font-body text-sm text-charcoal/65">{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </AnimateOnScroll>

                      <AnimateOnScroll variant="fadeUp" delay={0.3}>
                        <div className="flex flex-wrap gap-3">
                          <Link href="/quote" className="btn-primary group">
                            Get a Quote
                            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                          </Link>
                          <a
                            href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`Hi TNT Thatching! I'd like to enquire about your ${service.title} service.`)}`}
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] text-white font-body font-medium text-sm transition-all hover:bg-[#1db954]"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                            WhatsApp
                          </a>
                        </div>
                      </AnimateOnScroll>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* ── BOTTOM CTA ─────────────────────────────────────── */}
      <section className="py-16 bg-charcoal">
        <div className="section-padding flex flex-col md:flex-row items-center justify-between gap-6 max-w-7xl mx-auto">
          <div>
            <h3 className="font-display text-2xl md:text-3xl text-ivory font-bold mb-1">
              Have a project in mind?
            </h3>
            <p className="font-body text-sm text-ivory/55">
              Call us on {siteConfig.contact.phone} or request a quote online.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a href={`tel:${siteConfig.contact.phone.replace(/\s/g,"")}`} className="inline-flex items-center gap-2 px-5 py-3 border border-ivory/25 text-ivory font-body text-sm hover:bg-ivory/10 transition-colors">
              <Phone size={14} />
              {siteConfig.contact.phone}
            </a>
            <Link href="/quote" className="btn-primary group">
              Request a Quote
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
