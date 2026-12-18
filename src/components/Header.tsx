"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "@/lib/data";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mega, setMega] = useState<null | "services" | "industries">(null);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b bg-[#FDFCF8]/95 backdrop-blur-xl border-black/5 shadow-[0_8px_32px_rgba(12,50,38,0.08)]"
        onMouseLeave={() => setMega(null)}
      >
        {/* Top bar */}
        <div className="hidden lg:block border-b border-black/5 bg-[#0C3226] text-white/90 text-[11px] tracking-[0.12em] uppercase font-semibold">
          <div className="mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12 py-2 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span>Strategic Solutions. Sustainable Growth.</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="mailto:asjad.alam@asjorax.com" className="hover:text-white transition">asjad.alam@asjorax.com</a>
              <a href="tel:+918750112578" className="hover:text-white transition">+91 8750112578</a>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12">
          <div className="flex h-[76px] lg:h-[88px] items-center justify-between gap-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0 group py-2">
              <div className="relative">
                <div className="flex items-center justify-center h-12 lg:h-14">
                  <img src="/logos/logo-primary.png" alt="Asjorax Consulting" className="h-full w-auto object-contain mix-blend-multiply" />
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {[
                { label: "About", href: "/about" },
              ].map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.label}
                    href={l.href}
                    className={`px-3 xl:px-4 py-2 rounded-full text-[15px] font-semibold tracking-[0.04em] transition ${
                      active ? "bg-[#0C3226] text-white" : "text-[#0C3226]/80 hover:text-[#0C3226]"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <div
                className="relative"
                onMouseEnter={() => setMega("services")}
                onMouseLeave={() => setMega(null)}
              >
                <Link
                  href="/services"
                  onClick={() => setMega(null)}
                  className={`px-3 xl:px-4 py-2 rounded-full text-[15px] font-semibold tracking-[0.04em] flex items-center gap-1.5 transition ${
                    pathname.startsWith("/services")
                      ? "bg-[#0C3226] text-white"
                      : mega === "services"
                      ? "text-[#0C3226]"
                      : "text-[#0C3226]/80 hover:text-[#0C3226]"
                  }`}
                >
                  Services
                  <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${mega === "services" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>

                <AnimatePresence>
                  {mega === "services" && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[740px] xl:w-[820px] z-50"
                    >
                      <div className="rounded-2xl bg-[#FDFCF8] border border-black/10 shadow-[0_24px_64px_rgba(0,0,0,0.14)] p-5">
                        <div className="grid grid-cols-3 gap-2">
                          {services.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              onClick={() => setMega(null)}
                              className="group flex items-center gap-2.5 rounded-xl bg-white border border-black/5 p-2.5 hover:shadow-md hover:border-black/10 transition"
                            >
                              <div className="w-7 h-7 shrink-0 rounded-full bg-[#0C3226] text-white grid place-items-center text-xs">{s.icon}</div>
                              <div className="font-semibold text-[12px] leading-tight text-[#0C3226] group-hover:text-[#1B4D3E] line-clamp-2">{s.title}</div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-3 pt-3 border-t border-black/5 flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-[#0C3226]/50">14 Specialized Practices</span>
                          <Link href="/services" onClick={() => setMega(null)} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C3226] hover:underline">
                            View all services ↗
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {[
                { label: "Case Studies", href: "/case-studies" },
                { label: "Insights", href: "/insights" },
                { label: "CSR", href: "/csr" },
                { label: "Employee Well-being", href: "/wellbeing" },
                { label: "Careers", href: "/careers" },
              ].map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.label}
                    href={l.href}
                    className={`px-3 xl:px-4 py-2 rounded-full text-[15px] font-semibold tracking-[0.04em] transition ${
                      active ? "bg-[#0C3226] text-white" : "text-[#0C3226]/80 hover:text-[#0C3226]"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 lg:gap-3">
              <Link href="/contact" className="hidden lg:inline-flex items-center gap-2 bg-[#0C3226] text-white px-5 xl:px-6 py-3 rounded-full text-[15px] font-bold tracking-[0.06em] uppercase hover:bg-[#143D30] transition luxury-shadow">
                Contact Us <span>↗</span>
              </Link>
              <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden w-10 h-10 grid place-items-center rounded-full bg-[#0C3226] text-white">
                <span className="text-lg leading-none">{mobileOpen ? "✕" : "☰"}</span>
              </button>
            </div>
          </div>
        </div>



        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-[#FDFCF8] border-t border-black/5 overflow-hidden">
              <div className="px-5 py-6 space-y-1 max-h-[80vh] overflow-y-auto">
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className={`block py-3 px-3 rounded-xl text-lg font-bold border-b border-black/5 ${
                    pathname === "/about" ? "bg-[#0C3226] text-white" : "text-[#0C3226]"
                  }`}
                >
                  About
                </Link>
                <details className="group border-b border-black/5">
                  <summary
                    className={`list-none py-3 px-3 rounded-xl flex items-center justify-between text-lg font-bold cursor-pointer ${
                      pathname.startsWith("/services") ? "bg-[#0C3226] text-white" : "text-[#0C3226]"
                    }`}
                  >
                    <Link href="/services" onClick={() => setMobileOpen(false)}>Services</Link>
                    <svg className="w-4 h-4 group-open:rotate-180 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="pb-4 pt-2 grid grid-cols-1 gap-2">
                    {services.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-black/5">
                        <span className="w-8 h-8 rounded-full bg-[#0C3226] text-white grid place-items-center text-xs">{s.icon}</span>
                        <span className="text-sm font-semibold text-[#0C3226]">{s.title}</span>
                      </Link>
                    ))}
                  </div>
                </details>
                {[
                  { label: "Case Studies", href: "/case-studies" },
                  { label: "Insights", href: "/insights" },
                  { label: "CSR", href: "/csr" },
                  { label: "Employee Well-being", href: "/wellbeing" },
                  { label: "Careers", href: "/careers" },
                ].map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-3 px-3 rounded-xl text-lg font-bold border-b border-black/5 ${
                      pathname === l.href ? "bg-[#0C3226] text-white" : "text-[#0C3226]"
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
                <Link href="/contact" onClick={() => setMobileOpen(false)} className="mt-6 flex items-center justify-center gap-2 bg-[#0C3226] text-white py-4 rounded-full font-bold uppercase tracking-[0.06em] text-sm">
                  Contact Us ↗
                </Link>
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <Link href="/employers" onClick={() => setMobileOpen(false)} className="py-3 rounded-full border text-center font-bold text-sm">For Employers</Link>
                  <Link href="/job-seekers" onClick={() => setMobileOpen(false)} className="py-3 rounded-full border text-center font-bold text-sm">For Job Seekers</Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {/* Spacer for sticky header */}
      <div className="h-[72px] lg:h-[108px]" />
    </>
  );
}
