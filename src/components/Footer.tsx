"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { services } from "@/lib/data";
import NewsletterForm from "@/components/NewsletterForm";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-[#08231A] text-white relative overflow-hidden">
      {/* Decorative top line */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />

      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12">
        {/* Newsletter */}
        <div className="py-10 lg:py-14 grid lg:grid-cols-12 gap-8 items-center border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="text-[11px] tracking-[0.18em] uppercase font-bold text-white/50">The Asjorax Letter</div>
            <h3 className="mt-2 font-serif text-[28px] lg:text-[32px] leading-none">Board-level insight,<br />monthly.</h3>
          </div>
          <div className="lg:col-span-7">
            <NewsletterForm />
          </div>
          <div className="lg:col-span-12 text-[11px] text-white/40 -mt-4">No spam. Unsubscribe anytime. Privacy-first.</div>
        </div>

        {/* Main grid */}
        <div className="py-12 lg:py-16 grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="col-span-2 lg:col-span-4">
            <div className="inline-flex items-center h-14 lg:h-16 bg-white/95 rounded-xl px-3 py-1.5">
              <img src="/logos/logo-secondary.png" alt="Asjorax Consulting" className="h-full w-auto object-contain mix-blend-multiply" />
            </div>
            <p className="mt-5 text-sm leading-6 text-white/70 max-w-sm">Boutique craft. Enterprise rigor. We partner with ambitious leaders to design strategy, build capability, and deliver sustainable growth across the GCC and beyond.</p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.facebook.com/share/1ChSLvSUML/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 grid place-items-center hover:bg-white hover:text-[#08231A] transition"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/asjorax.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 grid place-items-center hover:bg-white hover:text-[#08231A] transition"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/asjorax_consulting"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 grid place-items-center hover:bg-white hover:text-[#08231A] transition"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
            </div>
            <div className="mt-8 text-xs leading-5 text-white/60 space-y-1">
              <div className="font-semibold text-white/80">Our Office — Asjorax Consulting (OPC) Private Limited</div>
              <div>Swaraj Puri Road, Near Fire Station, Gaya, Bihar – 823001, India.</div>
              <div className="text-emerald-300/90 font-medium pt-1">Service Coverage: Serving Businesses Across India (PAN India).</div>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <div className="text-[11px] tracking-[0.18em] uppercase font-bold text-white/50 mb-4">Company</div>
            <ul className="space-y-3 text-sm text-white/80">
              {[
                ["About Us", "/about"],
                ["Case Studies", "/case-studies"],
                ["Insights", "/insights"],
                ["CSR", "/csr"],
                ["Employee Wellbeing", "/wellbeing"],
                ["Careers", "/careers"],
              ].map(([l,h])=>(
                <li key={l}><Link href={h} className="hover:text-white transition">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <div className="text-[11px] tracking-[0.18em] uppercase font-bold text-white/50 mb-4">Services</div>
            <ul className="space-y-2.5 text-sm text-white/80 columns-1">
              {services.slice(0,8).map(s=>(
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white transition leading-tight block">{s.title}</Link></li>
              ))}
              <li><Link href="/services" className="text-white font-bold underline underline-offset-4">View all 14 →</Link></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <div className="text-[11px] tracking-[0.18em] uppercase font-bold text-white/50 mb-4">Get in touch</div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur">
              <div className="text-sm font-semibold">Book a consultation</div>
              <p className="text-sm leading-5 text-white/60 mt-1">30-minute discovery with a Partner. No pitch, just clarity.</p>
              <Link href="/contact" className="mt-4 inline-flex w-full justify-center bg-white text-[#08231A] py-3 rounded-full font-bold text-sm">Start conversation ↗</Link>
              <div className="mt-4 text-xs text-white/50 space-y-1">
                <div>asjad.alam@asjorax.com</div>
                <div>+91 8750112578</div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-[11px]">
              <Link href="/employers" className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 transition">For Employers</Link>
              <Link href="/job-seekers" className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 transition">For Job Seekers</Link>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Asjorax Consulting (OPC) Private Limited. All rights reserved. Strategic Solutions. Sustainable Growth.</div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms & Conditions</Link>
            <Link href="/sitemap.xml" className="hover:text-white transition">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
