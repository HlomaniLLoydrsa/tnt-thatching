"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { siteConfig } from "@/lib/config";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const featured = siteConfig.gallery.projects.filter((p) => p.featured).slice(0, 6);

export default function GalleryPreview() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () =>
    setLightboxIndex((i) => (i === null ? 0 : (i - 1 + featured.length) % featured.length));
  const nextImage = () =>
    setLightboxIndex((i) => (i === null ? 0 : (i + 1) % featured.length));

  return (
    <section className="py-24 md:py-32 bg-ivory-light">
      <div className="section-padding max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <AnimateOnScroll variant="fadeUp">
              <span className="section-label">Our Work</span>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fadeUp" delay={0.1}>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mt-3 leading-tight text-balance">
                Projects That<br />
                <em className="text-forest not-italic">Speak for Themselves</em>
              </h2>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll variant="fadeIn" delay={0.2} className="flex-shrink-0">
            <Link href="/gallery" className="btn-primary group">
              Full Gallery
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimateOnScroll>
        </div>

        {/* Editorial asymmetric grid */}
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {/* Large feature — left */}
          {featured[0] && (
            <AnimateOnScroll variant="scaleIn" delay={0} className="col-span-12 md:col-span-7 row-span-2">
              <button
                onClick={() => openLightbox(0)}
                className="group relative block w-full h-72 md:h-[480px] overflow-hidden focus-visible:ring-2 focus-visible:ring-forest"
                aria-label={`View ${featured[0].title}`}
              >
                <Image
                  src={featured[0].src}
                  alt={featured[0].alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-80" />
                <div className="img-overlay" />
                {/* Zoom icon */}
                <div className="absolute top-4 right-4 w-9 h-9 bg-ivory/0 group-hover:bg-ivory/90 flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100">
                  <ZoomIn size={16} className="text-forest" />
                </div>
                {/* Label */}
                <div className="absolute bottom-5 left-5 text-left">
                  <p className="font-display text-xl text-ivory font-semibold">{featured[0].title}</p>
                  <p className="font-body text-xs text-ivory/60 mt-1">{featured[0].location}</p>
                </div>
              </button>
            </AnimateOnScroll>
          )}

          {/* Top right */}
          {featured[1] && (
            <AnimateOnScroll variant="scaleIn" delay={0.1} className="col-span-6 md:col-span-5">
              <button
                onClick={() => openLightbox(1)}
                className="group relative block w-full h-36 md:h-[232px] overflow-hidden focus-visible:ring-2 focus-visible:ring-forest"
                aria-label={`View ${featured[1].title}`}
              >
                <Image src={featured[1].src} alt={featured[1].alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 50vw, 42vw" />
                <div className="img-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent opacity-70" />
                <div className="absolute bottom-3 left-3">
                  <p className="font-display text-sm text-ivory font-medium">{featured[1].title}</p>
                </div>
              </button>
            </AnimateOnScroll>
          )}

          {/* Bottom right top */}
          {featured[2] && (
            <AnimateOnScroll variant="scaleIn" delay={0.15} className="col-span-6 md:col-span-5">
              <button
                onClick={() => openLightbox(2)}
                className="group relative block w-full h-36 md:h-[232px] overflow-hidden focus-visible:ring-2 focus-visible:ring-forest"
                aria-label={`View ${featured[2].title}`}
              >
                <Image src={featured[2].src} alt={featured[2].alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 50vw, 42vw" />
                <div className="img-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent opacity-70" />
                <div className="absolute bottom-3 left-3">
                  <p className="font-display text-sm text-ivory font-medium">{featured[2].title}</p>
                </div>
              </button>
            </AnimateOnScroll>
          )}

          {/* Bottom row */}
          {featured.slice(3, 6).map((project, i) => (
            <AnimateOnScroll key={project.id} variant="scaleIn" delay={0.1 * (i + 3)} className="col-span-4">
              <button
                onClick={() => openLightbox(i + 3)}
                className="group relative block w-full h-32 md:h-48 overflow-hidden focus-visible:ring-2 focus-visible:ring-forest"
                aria-label={`View ${project.title}`}
              >
                <Image src={project.src} alt={project.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 33vw, 25vw" />
                <div className="img-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-70" />
                <ZoomIn
                  size={14}
                  className="absolute top-2 right-2 text-ivory opacity-0 group-hover:opacity-80 transition-opacity duration-300"
                />
              </button>
            </AnimateOnScroll>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
            style={{ background: "rgba(23, 61, 46, 0.95)" }}
          >
            <button
              className="absolute top-5 right-5 w-10 h-10 border border-ivory/20 flex items-center justify-center text-ivory/70 hover:text-ivory hover:border-ivory/50 transition-colors z-10"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={18} />
            </button>

            <button
              className="absolute left-4 md:left-8 w-10 h-10 border border-ivory/20 flex items-center justify-center text-ivory/70 hover:text-ivory hover:border-ivory/50 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>

            <motion.div
              key={lightboxIndex}
              className="relative w-full max-w-4xl mx-10 h-[70vh] max-h-[80vh]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={featured[lightboxIndex].src}
                alt={featured[lightboxIndex].alt}
                fill
                className="object-contain"
                sizes="90vw"
                quality={90}
              />
            </motion.div>

            <button
              className="absolute right-4 md:right-8 w-10 h-10 border border-ivory/20 flex items-center justify-center text-ivory/70 hover:text-ivory hover:border-ivory/50 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>

            {/* Caption */}
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <p className="font-display text-ivory/80 text-sm">
                {featured[lightboxIndex].title} — {featured[lightboxIndex].location}
              </p>
              <p className="font-body text-ivory/40 text-xs mt-1">
                {lightboxIndex + 1} / {featured.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
