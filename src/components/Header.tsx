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
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b ${
          scrolled || mega || mobileOpen
            ? "bg-[#FDFCF8]/95 backdrop-blur-xl border-black/5 shadow-[0_8px_32px_rgba(12,50,38,0.08)]"
            : "bg-transparent border-transparent"
        }`}
        onMouseLeave={() => setMega(null)}
      >
        {/* Top bar */}
        <div className="hidden lg:flex items-center justify-between px-8 xl:px-12 py-2 text-[11px] tracking-[0.12em] uppercase font-semibold border-b border-black/5 bg-[#0C3226] text-white/90">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> Partnering Globally including Dubai, Saudi, Riyadh, USA, UK, France</span>
            <span className="opacity-50 hidden xl:inline">|</span>
            <span className="hidden xl:inline">Strategic Solutions. Sustainable Growth.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:hello@opalconsulting.ae" className="hover:text-white transition">hello@opalconsulting.ae</a>
            <a href="tel:+97144012345" className="hover:text-white transition">+971 4 401 2345</a>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12">
          <div className="flex h-[72px] lg:h-[84px] items-center justify-between gap-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0 group">
              <div className="relative">
                <div className="flex items-center justify-center h-14 lg:h-16">
                  <img src="/logos/logo-primary.png" alt="Opal Management & Consulting" className="h-full w-auto object-contain mix-blend-multiply" />
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
              ].map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.label}
                    href={l.href}
                    className={`px-3 xl:px-4 py-2 rounded-full text-[13px] font-semibold tracking-[0.04em] transition ${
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
                  className={`px-3 xl:px-4 py-2 rounded-full text-[13px] font-semibold tracking-[0.04em] flex items-center gap-1.5 transition ${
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
                          <span className="text-[11px] font-semibold text-[#0C3226]/50">13 Specialized Practices</span>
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
                { label: "CSR", href: "/csr" },
                { label: "Employee Well-being", href: "/wellbeing" },
                { label: "Contact", href: "/contact" },
              ].map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.label}
                    href={l.href}
                    className={`px-3 xl:px-4 py-2 rounded-full text-[13px] font-semibold tracking-[0.04em] transition ${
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
              <Link href="/contact" className="hidden lg:inline-flex items-center gap-2 bg-[#0C3226] text-white px-5 xl:px-6 py-3 rounded-full text-[13px] font-bold tracking-[0.06em] uppercase hover:bg-[#143D30] transition luxury-shadow">
                Book Consultation <span>↗</span>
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
                <Link href="/" onClick={()=>setMobileOpen(false)} className="block py-3 text-lg font-bold border-b border-black/5">Home</Link>
                <Link href="/about" onClick={()=>setMobileOpen(false)} className="block py-3 text-lg font-bold border-b border-black/5">About</Link>
                <details className="group border-b border-black/5">
                  <summary className="list-none py-3 flex items-center justify-between text-lg font-bold">Services <span className="group-open:rotate-180 transition">⌄</span></summary>
                  <div className="pb-4 grid grid-cols-1 gap-2">
                    {services.map(s=>(
                      <Link key={s.slug} href={`/services/${s.slug}`} onClick={()=>setMobileOpen(false)} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-black/5">
                        <span className="w-8 h-8 rounded-full bg-[#0C3226] text-white grid place-items-center text-xs">{s.icon}</span>
                        <span className="text-sm font-semibold">{s.title}</span>
                      </Link>
                    ))}
                  </div>
                </details>
                <Link href="/csr" onClick={()=>setMobileOpen(false)} className="block py-3 text-lg font-bold border-b border-black/5">CSR</Link>
                <Link href="/wellbeing" onClick={()=>setMobileOpen(false)} className="block py-3 text-lg font-bold border-b border-black/5">Employee Wellbeing</Link>
                <Link href="/contact" onClick={()=>setMobileOpen(false)} className="mt-6 flex items-center justify-center gap-2 bg-[#0C3226] text-white py-4 rounded-full font-bold">Book Consultation ↗</Link>
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <Link href="/employers" onClick={()=>setMobileOpen(false)} className="py-3 rounded-full border text-center font-bold text-sm">For Employers</Link>
                  <Link href="/job-seekers" onClick={()=>setMobileOpen(false)} className="py-3 rounded-full border text-center font-bold text-sm">For Job Seekers</Link>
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
