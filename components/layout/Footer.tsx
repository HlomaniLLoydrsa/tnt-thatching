import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { Phone } from "lucide-react";

const WA_ICON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const navLinks = [
  { href: "/",         label: "Home"            },
  { href: "/services", label: "Services"        },
  { href: "/gallery",  label: "Gallery"         },
  { href: "/faq",      label: "FAQ"             },
  { href: "/quote",    label: "Get a Quote"     },
];

export default function Footer() {
  const year  = new Date().getFullYear();
  const waUrl = `https://wa.me/${siteConfig.contact.whatsapp}`;
  const waMsg = (t: string) => `${waUrl}?text=${encodeURIComponent(t)}`;

  return (
    <footer className="bg-charcoal text-ivory/80">

      {/* ── CTA BAND ───────────────────────────────────────────── */}
      <div className="bg-forest">
        <div className="section-padding py-9 md:py-11 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="min-w-0">
            <h3 className="font-display text-xl md:text-2xl text-ivory font-bold mb-1">
              Ready to transform your property?
            </h3>
            <p className="font-body text-sm text-ivory/65">
              Call or WhatsApp us on{" "}
              <a href={`tel:${siteConfig.contact.phone.replace(/\s/g,"")}`}
                className="text-ivory font-semibold hover:underline">
                {siteConfig.contact.phone}
              </a>
            </p>
          </div>
          <div className="flex flex-row gap-3 flex-shrink-0">
            <Link href="/quote"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-ivory/40 text-ivory font-body font-medium text-sm hover:bg-ivory/10 transition-colors whitespace-nowrap">
              Get a Quote
            </Link>
            <a href={waMsg("Hi TNT Thatching! I'd like to get a quote.")}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white font-body font-medium text-sm hover:bg-[#1db954] transition-colors whitespace-nowrap">
              {WA_ICON}
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ── MAIN COLUMNS ───────────────────────────────────────── */}
      <div className="section-padding py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">

          {/* ── Col 1: Brand ── */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <span className="font-display text-2xl font-bold text-ivory">TNT</span>
              <span className="font-body text-[9px] block font-semibold tracking-[0.3em] uppercase text-sage mt-0.5">
                Thatching
              </span>
            </div>
            <p className="font-body text-xs text-ivory/50 leading-relaxed mb-5 max-w-[200px]">
              {siteConfig.description}
            </p>
            {/* WhatsApp icon */}
            <a href={waUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#25D366] hover:text-[#1db954] transition-colors font-body text-xs"
              aria-label="WhatsApp">
              {WA_ICON}
              <span>{siteConfig.contact.phone}</span>
            </a>
          </div>

          {/* ── Col 2: Navigation ── */}
          <div>
            <h4 className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-sage mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5" role="list">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="font-body text-sm text-ivory/55 hover:text-ivory transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Services ── */}
          <div>
            <h4 className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-sage mb-4">
              Services
            </h4>
            <ul className="space-y-2.5" role="list">
              {siteConfig.services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`}
                    className="font-body text-sm text-ivory/55 hover:text-ivory transition-colors duration-200">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Contact ── */}
          <div>
            <h4 className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-sage mb-4">
              Contact
            </h4>
            <ul className="space-y-3" role="list">

              {/* Call */}
              <li className="flex items-center gap-2.5">
                <Phone size={13} className="text-brown flex-shrink-0" />
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g,"")}`}
                  className="font-body text-sm text-ivory/60 hover:text-ivory transition-colors">
                  {siteConfig.contact.phone}
                </a>
              </li>

              {/* WhatsApp */}
              <li className="flex items-center gap-2.5">
                <span className="text-[#25D366]">{WA_ICON}</span>
                <a href={waMsg("Hi TNT Thatching! I'd like to find out more.")}
                  target="_blank" rel="noopener noreferrer"
                  className="font-body text-sm text-ivory/60 hover:text-[#25D366] transition-colors">
                  WhatsApp Us
                </a>
              </li>

              {/* Area */}
              <li className="flex items-start gap-2.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                  className="text-brown flex-shrink-0 mt-0.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="font-body text-sm text-ivory/55">
                  {siteConfig.contact.operatingAreas}
                </span>
              </li>
            </ul>

            <a href={waMsg("Hi TNT Thatching! I'd like to get a quote.")}
              target="_blank" rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white font-body font-medium text-xs hover:bg-[#1db954] transition-colors">
              {WA_ICON}
              Chat on WhatsApp
            </a>
          </div>

        </div>
      </div>

      {/* ── BOTTOM BAR ─────────────────────────────────────────── */}
      <div className="border-t border-ivory/[0.07]">
        <div className="section-padding py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-ivory/25">
            © {year} TNT Thatching. All rights reserved.
          </p>
          <p className="font-body text-xs text-ivory/18">
            Crafted by <span className="text-ivory/30">TrioTech Digital</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
