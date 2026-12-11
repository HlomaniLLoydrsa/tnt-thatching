import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import ServicesPreview from "@/components/sections/ServicesPreview";
import GalleryPreview from "@/components/sections/GalleryPreview";
import CallToAction from "@/components/sections/CallToAction";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesPreview />
      <GalleryPreview />
      <CallToAction />
      <TestimonialsSection />
    </>
  );
}
