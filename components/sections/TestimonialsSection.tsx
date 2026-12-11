"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const testimonials = [
  {
    id: 1,
    quote:
      "TNT Thatching did an incredible job on our lapa. The team was professional, punctual and the finish is absolutely beautiful. Highly recommend them to anyone looking for quality thatching work.",
    name: "Sipho Dlamini",
    location: "Pretoria, Gauteng",
    initials: "SD",
    service: "Thatch Roof Installation",
  },
  {
    id: 2,
    quote:
      "We had our old thatch roof repaired and it looks brand new. The guys knew exactly what they were doing and cleaned up perfectly afterwards. Great service and fair pricing.",
    name: "Marelize van der Berg",
    location: "Johannesburg, Gauteng",
    initials: "MV",
    service: "Thatch Roof Repairs",
  },
  {
    id: 3,
    quote:
      "From the quote to the final coat of paint, everything was handled professionally. Our house looks completely transformed. We will definitely be using TNT Thatching again.",
    name: "Thabo Nkosi",
    location: "Centurion, Gauteng",
    initials: "TN",
    service: "Painting Services",
  },
  {
    id: 4,
    quote:
      "They felled three large trees on our property safely and cleared everything the same day. No mess, no fuss — just excellent work. Very impressed with the whole team.",
    name: "Annelize Botha",
    location: "Midrand, Gauteng",
    initials: "AB",
    service: "Tree Felling",
  },
  {
    id: 5,
    quote:
      "Our entertainment area now has a stunning thatched roof. The craftsmanship is top quality and the team was a pleasure to work with from start to finish.",
    name: "Kagiso Molefe",
    location: "Soweto, Gauteng",
    initials: "KM",
    service: "Thatch Roof Installation",
  },
];

function StarRating() {
  return (
    <div className="flex items-center gap-1" aria-label="5 star rating">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={13} className="text-[#f5a623] fill-[#f5a623]" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((i) => (i + 1) % testimonials.length);

  return (
    <section className="py-24 md:py-32 bg-ivory-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-sage/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="section-padding max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <AnimateOnScroll variant="fadeUp">
            <span className="section-label">Client Testimonials</span>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.1}>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mt-3 text-balance">
              What Our Clients Say
            </h2>
          </AnimateOnScroll>
        </div>

        {/* Carousel */}
        <AnimateOnScroll variant="fadeIn" delay={0.2}>
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-white border border-sage/20 p-8 md:p-12 shadow-card relative"
              >
                {/* Large decorative quote mark */}
                <Quote size={52} className="text-forest/8 absolute top-6 left-6" strokeWidth={1} />

                {/* Service tag */}
                <div className="mb-5">
                  <span className="font-body text-[10px] font-semibold tracking-[0.18em] uppercase px-3 py-1 bg-forest/8 border border-forest/15 text-forest">
                    {testimonials[current].service}
                  </span>
                </div>

                {/* Star rating */}
                <div className="mb-5">
                  <StarRating />
                </div>

                {/* Quote */}
                <blockquote className="font-accent text-lg md:text-xl text-charcoal/75 leading-relaxed italic mb-8 relative z-10">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </blockquote>

                {/* Attribution */}
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                    <span className="font-body text-sm font-bold text-ivory">
                      {testimonials[current].initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-charcoal">
                      {testimonials[current].name}
                    </p>
                    <p className="font-body text-xs text-charcoal/45 mt-0.5">
                      {testimonials[current].location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              {/* Dot indicators */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === current
                        ? "w-6 h-2 bg-forest"
                        : "w-2 h-2 bg-sage/40 hover:bg-sage"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              {/* Arrow buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 border border-sage/30 flex items-center justify-center text-charcoal/50 hover:text-forest hover:border-forest transition-all duration-300"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 border border-sage/30 flex items-center justify-center text-charcoal/50 hover:text-forest hover:border-forest transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
