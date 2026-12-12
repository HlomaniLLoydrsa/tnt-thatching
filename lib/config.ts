/**
 * TNT THATCHING — Central Site Configuration
 * ============================================
 * Single source of truth. Update here — everything else reads from this file.
 */

export const siteConfig = {
  // ─── BUSINESS DETAILS ──────────────────────────────────────────────────────
  name: "TNT Thatching",
  tagline: "Rooted in Craftsmanship. Built to Last.",
  description:
    "Professional thatching, construction and property services — delivered with craftsmanship you can trust.",
  shortDescription: "Professional thatching, construction & property services.",

  // ─── CONTACT ───────────────────────────────────────────────────────────────
  contact: {
    phone:        "063 461 9644",
    whatsapp:     "27634619644",   // 063 461 9644 in international format
    address:      "Rosebank, Johannesburg",
    operatingAreas: "Rosebank, Johannesburg & Surrounding Areas",
  },

  // ─── SOCIAL ────────────────────────────────────────────────────────────────
  social: {
    facebook:  "",
    instagram: "",
  },

  // ─── SEO ───────────────────────────────────────────────────────────────────
  seo: {
    title:       "TNT Thatching | Thatching, Construction & Property Services",
    description: "TNT Thatching offers expert thatch roof installation, repairs, house renovations, demolition & rebuilding, painting and tree felling. Call 063 461 9644.",
    keywords:    "thatching, thatch roof installation, thatch repairs, house renovations, demolition, painting services, tree felling, TNT Thatching, South Africa",
    ogImage:     "/images/hero-installl.jpg",
  },

  // ─── SERVICE CATEGORIES ────────────────────────────────────────────────────
  serviceCategories: [
    { id: "thatching",    label: "Thatching Solutions",        description: "Expert thatching — from new installations to repairs." },
    { id: "construction", label: "Construction & Renovations", description: "Full construction, renovation and rebuilding services." },
    { id: "maintenance",  label: "Property Maintenance",       description: "Painting and tree felling to keep your property in top shape." },
  ],

  // ─── SERVICES ──────────────────────────────────────────────────────────────
  services: [
    {
      id: "thatch-installation",
      category: "thatching",
      title: "Thatch Roof Installation",
      shortDescription: "Professional thatch roof installation for homes, lapas, carports and outdoor entertainment areas.",
      description: "We install quality thatched roofs on a wide range of structures. Our skilled teams take pride in every installation, ensuring a beautiful and long-lasting result.",
      icon: "home",
      image: "/images/project-7.jpg",
    },
    {
      id: "thatch-repairs",
      category: "thatching",
      title: "Thatch Roof Repairs",
      shortDescription: "Expert repairs to restore, reinforce and extend the life of your existing thatched roof.",
      description: "Whether your thatch is thinning, damaged or due for maintenance, our team will assess and restore it to its best condition.",
      icon: "wrench",
      image: "/images/project-9.jpg",
    },
    {
      id: "renovations",
      category: "construction",
      title: "House Renovations",
      shortDescription: "Quality renovation work to upgrade, extend or transform your home.",
      description: "From small upgrades to full property transformations, we bring skill and attention to detail to every renovation project.",
      icon: "hammer",
      image: "/images/project-8.jpg",
    },
    {
      id: "demolition",
      category: "construction",
      title: "House Demolition & Rebuilding",
      shortDescription: "Safe, professional demolition and rebuilding for properties requiring a fresh start.",
      description: "We handle demolition safely and professionally, then rebuild to your specifications with the same team and quality standards.",
      icon: "building",
      image: "/images/project-11.jpg",
    },
    {
      id: "painting",
      category: "maintenance",
      title: "Painting Services",
      shortDescription: "Interior and exterior painting that gives your property a clean, lasting finish.",
      description: "Our painting teams deliver professional results on interior and exterior surfaces, using quality materials for a finish that lasts.",
      icon: "paintbrush",
      image: "/images/project-12.jpg",
    },
    {
      id: "tree-felling",
      category: "maintenance",
      title: "Tree Felling",
      shortDescription: "Safe, controlled tree felling and removal to protect your property and clear your site.",
      description: "We carry out tree felling safely and efficiently with full site cleanup. Ideal for site clearing before construction or removing hazardous trees.",
      icon: "tree",
      image: "/images/project-13.jpg",
    },
  ],

  // ─── GALLERY ───────────────────────────────────────────────────────────────
  gallery: {
    projects: [
      { id: 1,  src: "/images/project-1.jpg",  alt: "Thatched roof project",        title: "Residential Thatch Roof",    category: "residential",   location: "Johannesburg", featured: true  },
      { id: 2,  src: "/images/project-2.jpg",  alt: "Thatched roof project",        title: "Residential Thatch Roof",    category: "residential",   location: "Johannesburg", featured: true  },
      { id: 3,  src: "/images/project-3.jpg",  alt: "Thatched entertainment area",  title: "Outdoor Entertainment Area", category: "entertainment", location: "Johannesburg", featured: false },
      { id: 4,  src: "/images/project-4.jpg",  alt: "Thatching installation",       title: "Thatch Installation",        category: "installation",  location: "Johannesburg", featured: false },
      { id: 5,  src: "/images/project-5.jpg",  alt: "Thatched roof project",        title: "Residential Thatch Roof",    category: "residential",   location: "Johannesburg", featured: true  },
      { id: 6,  src: "/images/project-6.jpg",  alt: "Lapa structure",               title: "Lapa & Entertainment Area",  category: "entertainment", location: "Johannesburg", featured: false },
      { id: 7,  src: "/images/project-7.jpg",  alt: "Thatch roof installation",     title: "Thatch Roof Installation",   category: "installation",  location: "Johannesburg", featured: true  },
      { id: 8,  src: "/images/project-8.jpg",  alt: "House renovation project",     title: "House Renovation",           category: "renovation",    location: "Johannesburg", featured: false },
      { id: 9,  src: "/images/project-9.jpg",  alt: "Thatch repair work",           title: "Thatch Roof Repair",         category: "installation",  location: "Johannesburg", featured: false },
      { id: 10, src: "/images/project-10.jpg", alt: "Outdoor thatched structure",   title: "Outdoor Thatch Structure",   category: "entertainment", location: "Johannesburg", featured: true  },
      { id: 11, src: "/images/project-11.jpg", alt: "Construction project",         title: "Construction Project",       category: "renovation",    location: "Johannesburg", featured: false },
      { id: 12, src: "/images/project-12.jpg", alt: "Exterior painting",            title: "Exterior Painting",          category: "maintenance",   location: "Johannesburg", featured: false },
      { id: 13, src: "/images/project-13.jpg", alt: "Property maintenance",         title: "Property Maintenance",       category: "maintenance",   location: "Johannesburg", featured: false },
      { id: 14, src: "/images/project-14.jpg", alt: "Completed project showcase",   title: "Project Showcase",           category: "residential",   location: "Johannesburg", featured: true  },
      { id: 15, src: "/images/project-15.jpg", alt: "Thatched roof project",        title: "Thatch Roof Installation",   category: "installation",  location: "Johannesburg", featured: true  },
      { id: 16, src: "/images/project-16.jpg", alt: "Thatched roof project",        title: "Residential Thatch Roof",    category: "residential",   location: "Johannesburg", featured: false },
      { id: 17, src: "/images/project-17.jpg", alt: "Thatching craftsmanship",      title: "Thatch Installation",        category: "installation",  location: "Johannesburg", featured: true  },
      { id: 18, src: "/images/project-18.jpg", alt: "Thatched structure",           title: "Outdoor Thatch Structure",   category: "entertainment", location: "Johannesburg", featured: false },
      { id: 19, src: "/images/project-19.jpg", alt: "Thatched entertainment area",  title: "Lapa & Entertainment Area",  category: "entertainment", location: "Johannesburg", featured: false },
      { id: 20, src: "/images/project-20.jpg", alt: "Thatch roof project",          title: "Residential Project",        category: "residential",   location: "Johannesburg", featured: true  },
      { id: 21, src: "/images/project-21.jpg", alt: "Thatching installation work",  title: "Thatch Roof Installation",   category: "installation",  location: "Johannesburg", featured: false },
      { id: 22, src: "/images/project-22.jpg", alt: "Thatched roof detail",         title: "Craftsmanship Detail",       category: "installation",  location: "Johannesburg", featured: false },
      { id: 23, src: "/images/project-23.jpg", alt: "Thatched structure",           title: "Outdoor Structure",          category: "entertainment", location: "Johannesburg", featured: false },
      { id: 24, src: "/images/project-24.jpg", alt: "Residential thatch project",   title: "Residential Thatch Roof",    category: "residential",   location: "Johannesburg", featured: false },
      { id: 25, src: "/images/project-25.jpg", alt: "Completed thatching project",  title: "Project Showcase",           category: "residential",   location: "Johannesburg", featured: true  },
    ],
    categories: [
      { id: "all",           label: "All Projects"        },
      { id: "residential",   label: "Residential"         },
      { id: "installation",  label: "Thatch Installation" },
      { id: "entertainment", label: "Entertainment Areas" },
      { id: "renovation",    label: "Renovations"         },
      { id: "maintenance",   label: "Maintenance"         },
    ],
  },

  // ─── FAQ ───────────────────────────────────────────────────────────────────
  faq: [
    {
      id: 1,
      category: "general",
      question: "What services does TNT Thatching offer?",
      answer: "TNT Thatching offers six services: Thatch Roof Installation, Thatch Roof Repairs, House Renovations, House Demolition & Rebuilding, Painting Services, and Tree Felling.",
    },
    {
      id: 2,
      category: "general",
      question: "How do I get in touch with TNT Thatching?",
      answer: "The easiest way is via WhatsApp on 063 461 9644. You can also call us on the same number, or submit a quotation request through our online form.",
    },
    {
      id: 3,
      category: "general",
      question: "Which areas does TNT Thatching service?",
      answer: "We operate across South Africa. Contact us on 063 461 9644 to confirm availability in your specific area.",
    },
    {
      id: 4,
      category: "installation",
      question: "How long does a thatch roof installation take?",
      answer: "Duration depends on the size and complexity of the project. Contact us on 063 461 9644 or via WhatsApp for a site-specific timeline.",
    },
    {
      id: 5,
      category: "installation",
      question: "Do you repair existing thatch roofs?",
      answer: "Yes. We offer professional thatch roof repairs to restore, reinforce and extend the life of your existing thatched roof. WhatsApp us on 063 461 9644 to arrange an assessment.",
    },
    {
      id: 6,
      category: "pricing",
      question: "How do I get a price for my project?",
      answer: "Fill in our online quotation request form or WhatsApp us directly on 063 461 9644. We will review your project details and get back to you with a quote.",
    },
    {
      id: 7,
      category: "pricing",
      question: "Do you provide free quotations?",
      answer: "Contact us on 063 461 9644 or via WhatsApp to discuss your project and we will advise on our quotation process.",
    },
    {
      id: 8,
      category: "maintenance",
      question: "Do you offer painting and tree felling?",
      answer: "Yes. TNT Thatching offers both interior and exterior painting services, as well as safe and professional tree felling and site clearing.",
    },
  ],

  // ─── QUOTE FORM ────────────────────────────────────────────────────────────
  quote: {
    serviceOptions: [
      "Thatch Roof Installation",
      "Thatch Roof Repairs",
      "House Renovations",
      "House Demolition & Rebuilding",
      "Painting Services",
      "Tree Felling",
      "Multiple Services (describe below)",
    ],
    projectTypes: [
      "New Residential Roof",
      "Lapa / Entertainment Area",
      "Re-thatching / Repair",
      "Carport",
      "House Renovation",
      "Demolition & Rebuild",
      "Commercial Property",
      "Other",
    ],
  },
};

/** Build a WhatsApp message URL from a pre-formatted message string */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encoded}`;
}
