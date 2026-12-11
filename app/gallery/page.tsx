"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, Grid3x3 } from "lucide-react";
import { siteConfig } from "@/lib/config";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const projects = siteConfig.gallery.projects;
const categories = siteConfig.gallery.categories;

export default function GalleryPage() {
  const [filter, setFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () =>
    setLightboxIndex((i) => (i === null ? 0 : (i - 1 + filtered.length) % filtered.length));
  const nextImage = () =>
    setLightboxIndex((i) => (i === null ? 0 : (i + 1) % filtered.length));

  // Keyboard navigation
  if (typeof window !== "undefined") {
    window.onkeydown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };
  }

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/project-2.jpg"
            alt="Project gallery"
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
            <span className="section-label text-sage/70">Our Portfolio</span>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.1}>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ivory mt-4 mb-6 leading-tight text-balance">
              Project Gallery
            </h1>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.2}>
            <p className="font-body text-base md:text-lg text-ivory/70 max-w-2xl mx-auto leading-relaxed text-balance">
              Explore a selection of our completed projects, from residential thatched roofs to
              outdoor entertainment areas.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Filter bar */}
      <section className="py-8 bg-ivory border-b border-sage/15 sticky top-[80px] z-20 backdrop-blur-sm">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-2 text-charcoal/50">
              <Grid3x3 size={16} />
              <span className="font-body text-sm font-medium">
                {filtered.length} {filtered.length === 1 ? "Project" : "Projects"}
              </span>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`font-body text-xs font-medium tracking-wide px-4 py-2 border transition-all duration-300 ${
                    filter === cat.id
                      ? "bg-forest text-ivory border-forest"
                      : "bg-transparent text-charcoal/60 border-sage/20 hover:border-forest/40 hover:text-forest"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Masonry gallery */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="section-padding max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              className="masonry-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  className="masonry-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                >
                  <button
                    onClick={() => openLightbox(i)}
                    className="group relative block w-full overflow-hidden bg-charcoal/5 hover:shadow-card-hover transition-all duration-500 focus-visible:ring-2 focus-visible:ring-forest"
                    aria-label={`View ${project.title}`}
                  >
                    <div className="relative w-full" style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 2 === 0 ? "1/1" : "4/3" }}>
                      <Image
                        src={project.src}
                        alt={project.alt}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                      <div className="img-overlay" />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Zoom icon */}
                      <div className="absolute top-3 right-3 w-8 h-8 bg-ivory/0 group-hover:bg-ivory/90 flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100">
                        <ZoomIn size={14} className="text-forest" />
                      </div>

                      {/* Info overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <p className="font-display text-sm text-ivory font-semibold">{project.title}</p>
                        <p className="font-body text-xs text-ivory/60 mt-0.5">{project.location}</p>
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="font-body text-charcoal/40">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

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
            style={{ background: "rgba(23, 61, 46, 0.96)" }}
          >
            {/* Close button */}
            <button
              className="absolute top-5 right-5 w-10 h-10 border border-ivory/20 flex items-center justify-center text-ivory/70 hover:text-ivory hover:border-ivory/50 transition-colors z-10"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={18} />
            </button>

            {/* Prev button */}
            <button
              className="absolute left-4 md:left-8 w-10 h-10 border border-ivory/20 flex items-center justify-center text-ivory/70 hover:text-ivory hover:border-ivory/50 transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              className="relative w-full max-w-5xl mx-10 h-[75vh] max-h-[85vh]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                fill
                className="object-contain"
                sizes="90vw"
                quality={95}
              />
            </motion.div>

            {/* Next button */}
            <button
              className="absolute right-4 md:right-8 w-10 h-10 border border-ivory/20 flex items-center justify-center text-ivory/70 hover:text-ivory hover:border-ivory/50 transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>

            {/* Caption */}
            <div className="absolute bottom-6 left-0 right-0 text-center px-6">
              <p className="font-display text-ivory/90 text-base md:text-lg font-semibold">
                {filtered[lightboxIndex].title}
              </p>
              <p className="font-body text-ivory/50 text-xs mt-1">
                {filtered[lightboxIndex].location}
              </p>
              <p className="font-body text-ivory/40 text-xs mt-2">
                {lightboxIndex + 1} / {filtered.length}
              </p>
              <p className="font-body text-ivory/30 text-[10px] mt-1 tracking-wide">
                Use ← → arrow keys to navigate • ESC to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
