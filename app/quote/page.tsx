"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, AlertCircle, Send } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/config";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const WA_ICON = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

/* ─── TYPES ─────────────────────────────────────────────────────────────── */
type FormData = {
  name: string;
  phone: string;
  location: string;
  service: string;
  description: string;
  additional: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialData: FormData = {
  name: "", phone: "", location: "",
  service: "", description: "", additional: "",
};

/* ─── FIELD WRAPPER ─────────────────────────────────────────────────────── */
function Field({ label, id, required, error, children }: {
  label: string; id: string; required?: boolean; error?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-body text-xs font-semibold tracking-[0.12em] uppercase text-charcoal/65 mb-2">
        {label}{required && <span className="text-brown ml-1" aria-hidden>*</span>}
      </label>
      {children}
      {error && (
        <motion.p
          className="mt-1.5 flex items-center gap-1.5 font-body text-xs text-red-600"
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <AlertCircle size={12} />{error}
        </motion.p>
      )}
    </div>
  );
}

/* ─── PAGE ──────────────────────────────────────────────────────────────── */
export default function QuotePage() {
  const [form, setForm]     = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);

  const update = (field: keyof FormData, value: string) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim())        e.name        = "Your name is required.";
    if (!form.phone.trim())       e.phone       = "A contact number is required.";
    else if (!/^[\d\s+\-()+]{7,20}$/.test(form.phone.trim())) e.phone = "Please enter a valid number.";
    if (!form.location.trim())    e.location    = "Project location is required.";
    if (!form.service)            e.service     = "Please select a service.";
    if (!form.description.trim()) e.description = "A brief description is required.";
    setErrors(e);

    // Scroll to first error
    if (Object.keys(e).length > 0) {
      const firstKey = Object.keys(e)[0];
      document.getElementById(firstKey)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    return Object.keys(e).length === 0;
  };

  const buildMessage = (): string => [
    "🏡 *TNT Thatching — Quotation Request*",
    "",
    `*Name:* ${form.name}`,
    `*Phone:* ${form.phone}`,
    `*Location:* ${form.location}`,
    `*Service:* ${form.service}`,
    "",
    `*Description:*`,
    form.description,
    form.additional ? `\n*Additional Info:*\n${form.additional}` : null,
  ].filter(Boolean).join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);

    // Open WhatsApp immediately — no confirm screen, no delay
    const url = buildWhatsAppUrl(buildMessage());
    window.open(url, "_blank", "noopener,noreferrer");

    // Reset form after a short pause so user sees the button feedback
    setTimeout(() => {
      setForm(initialData);
      setSending(false);
    }, 800);
  };

  const inputClass = (field: keyof FormData) =>
    `w-full font-body text-sm text-charcoal bg-white border ${
      errors[field] ? "border-red-400 bg-red-50/30" : "border-sage/25"
    } px-4 py-3 outline-none focus:border-forest/50 focus:ring-1 focus:ring-forest/20 transition-all duration-200 placeholder:text-charcoal/25`;

  return (
    <>
      {/* ── PAGE HERO ────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-forest overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/project-14.jpg" alt="Request a quote" fill className="object-cover opacity-20" sizes="100vw" priority />
          <div className="absolute inset-0 bg-forest/80" />
        </div>
        <div className="grain-overlay opacity-30" />
        <div className="relative z-10 section-padding max-w-4xl mx-auto text-center">
          <AnimateOnScroll variant="fadeUp">
            <span className="section-label text-sage/70">Get In Touch</span>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.1}>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ivory mt-4 mb-5 leading-tight">
              Request a Quote
            </h1>
          </AnimateOnScroll>
          <AnimateOnScroll variant="fadeUp" delay={0.2}>
            <p className="font-body text-base text-ivory/65 max-w-xl mx-auto leading-relaxed">
              Fill in your details and tap{" "}
              <strong className="text-ivory">Send via WhatsApp</strong> — your enquiry goes
              directly to us on <strong className="text-ivory">{siteConfig.contact.phone}</strong>.
            </p>
          </AnimateOnScroll>
        </div>
        <div className="absolute bottom-0 left-0 w-20 h-20 border-l-2 border-b-2 border-sage/20" />
        <div className="absolute top-24 right-10 w-14 h-14 border-t-2 border-r-2 border-sage/20" />
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <div className="bg-ivory-dark border-b border-sage/15">
        <div className="section-padding py-5 max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 text-center">
            {[
              { n: "1", text: "Fill in your project details" },
              { n: "2", text: "Tap Send via WhatsApp" },
              { n: "3", text: "Chat opens with your message ready" },
            ].map(({ n, text }) => (
              <div key={n} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-forest text-ivory flex items-center justify-center font-body text-xs font-bold flex-shrink-0">
                  {n}
                </div>
                <span className="font-body text-xs text-charcoal/60">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FORM ─────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="section-padding max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} noValidate className="space-y-8">

            {/* Contact Details */}
            <div>
              <h2 className="font-display text-xl font-bold text-charcoal mb-5 pb-3 border-b border-sage/15">
                Your Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Full Name" id="name" required error={errors.name}>
                  <input
                    id="name" type="text" value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your full name"
                    className={inputClass("name")}
                    autoComplete="name"
                  />
                </Field>
                <Field label="WhatsApp / Phone Number" id="phone" required error={errors.phone}>
                  <input
                    id="phone" type="tel" value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="e.g. 071 234 5678"
                    className={inputClass("phone")}
                    autoComplete="tel"
                  />
                </Field>
                <Field label="Project Location" id="location" required error={errors.location}>
                  <input
                    id="location" type="text" value={form.location}
                    onChange={(e) => update("location", e.target.value)}
                    placeholder="Town / Area / Province"
                    className={inputClass("location")}
                  />
                </Field>
              </div>
            </div>

            {/* Project Details */}
            <div>
              <h2 className="font-display text-xl font-bold text-charcoal mb-5 pb-3 border-b border-sage/15">
                Project Details
              </h2>
              <div className="space-y-5">
                <Field label="Service Required" id="service" required error={errors.service}>
                  <select
                    id="service" value={form.service}
                    onChange={(e) => update("service", e.target.value)}
                    className={`${inputClass("service")} cursor-pointer`}
                  >
                    <option value="">Select a service…</option>
                    {siteConfig.quote.serviceOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Project Description" id="description" required error={errors.description}>
                  <textarea
                    id="description" rows={4} value={form.description}
                    onChange={(e) => update("description", e.target.value)}
                    placeholder="Describe your project — size, timeline, any specific requirements…"
                    className={`${inputClass("description")} resize-none`}
                  />
                </Field>
                <Field label="Additional Information (optional)" id="additional" error={errors.additional}>
                  <textarea
                    id="additional" rows={3} value={form.additional}
                    onChange={(e) => update("additional", e.target.value)}
                    placeholder="Anything else you'd like us to know…"
                    className={`${inputClass("additional")} resize-none`}
                  />
                </Field>
              </div>
            </div>

            <p className="font-body text-xs text-charcoal/40">
              <span className="text-brown">*</span> Required fields
            </p>

            {/* Submit → straight to WhatsApp */}
            <motion.button
              type="submit"
              disabled={sending}
              className={`w-full inline-flex items-center justify-center gap-3 py-4 px-6 font-body font-semibold text-sm tracking-wide transition-all duration-300 ${
                sending
                  ? "bg-[#1db954] text-white cursor-not-allowed"
                  : "bg-[#25D366] text-white hover:bg-[#1db954] hover:shadow-strong"
              }`}
              whileTap={{ scale: 0.98 }}
            >
              {sending ? (
                <>
                  <motion.div
                    className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                  />
                  Opening WhatsApp…
                </>
              ) : (
                <>
                  {WA_ICON}
                  Send via WhatsApp
                  <ArrowRight size={15} />
                </>
              )}
            </motion.button>

          </form>
        </div>
      </section>
    </>
  );
}
