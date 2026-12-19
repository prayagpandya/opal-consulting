"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { insights as fallbackInsights } from "@/lib/data";
import NewsletterForm from "@/components/NewsletterForm";

const fadeUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function InsightsPage() {
  const [items, setItems] = useState(fallbackInsights);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState("");

  useEffect(() => {
    fetch("/api/insights", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.ok && Array.isArray(d.insights) && d.insights.length > 0) {
          setItems(d.insights);
        }
      })
      .catch(() => {});
  }, []);

  const categories = ["All", ...Array.from(new Set(items.map((i: any) => i.category).filter(Boolean)))];

  const filteredItems = items.filter((post: any) => {
    const matchesCat = selectedCategory === "All" || post.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title?.toLowerCase().includes(q) ||
      post.excerpt?.toLowerCase().includes(q) ||
      post.category?.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });
  
  return (
    <div className="bg-[#FDFCF8]">
      <section className="relative mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12 pt-10 lg:pt-16 pb-8 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, black 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div variants={fadeUp}>
            <h1 className="font-serif text-[42px] lg:text-[64px] leading-[0.9] text-[#0C3226]">Welcome to the Asjorax Consulting<br />Insights Hub.</h1>
            <p className="mt-4 max-w-[680px] text-[16px] leading-7 text-[#0C3226]/70">Explore practical knowledge, expert perspectives and industry updates covering Human Resources, Recruitment, Staffing, Payroll Management, Statutory Compliance and Business Consulting.</p>
            <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#0C3226]/65">We believe that informed decisions, effective workforce management and strong business strategies are essential for sustainable organisational growth. Through our articles, guides and industry insights, we aim to help business owners, HR professionals, employers and aspiring professionals understand evolving workplace practices, overcome business challenges and make informed decisions.</p>
            <div className="mt-4 text-sm font-bold tracking-[0.06em] uppercase text-[#0C3226]">Explore. Learn. Implement. Grow.</div>
          </motion.div>
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search insights..."
              className="h-11 rounded-full border border-black/10 bg-white px-5 w-[240px] outline-none focus:border-[#0C3226] text-sm shadow-sm"
            />
            <button type="button" className="h-11 w-11 rounded-full bg-[#0C3226] text-white grid place-items-center hover:bg-[#143D30] transition shadow-md">⌕</button>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="relative z-10 mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold border cursor-pointer hover:shadow-sm transition ${
                selectedCategory === cat
                  ? "bg-[#0C3226] text-white border-[#0C3226]"
                  : "bg-white border-black/10 text-[#0C3226]/70 hover:border-black/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12 pb-14 lg:pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((post: any) => (
            <div key={post.slug} className="h-full">
              <Link href={`/insights/${post.slug}`} className="group rounded-[24px] overflow-hidden bg-white border border-black/5 hover:shadow-xl hover:-translate-y-1 transition duration-500 flex flex-col h-full">
                <div className="overflow-hidden shrink-0">
                  <img src={post.image} alt={post.title} className="w-full h-[220px] object-cover group-hover:scale-105 transition duration-700" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[11px] tracking-[0.14em] uppercase font-bold text-[#0C3226]/40">{post.category} • {post.readTime || post.read}</div>
                  <div className="mt-2 font-bold leading-tight text-[#0C3226] text-lg group-hover:text-emerald-800 transition line-clamp-2">{post.title}</div>
                  <div className="mt-2 text-sm leading-5 text-[#0C3226]/60 line-clamp-2 flex-1">{post.excerpt}</div>
                  <div className="mt-4 pt-4 border-t border-black/5 text-xs font-bold text-[#0C3226]/60 flex justify-between items-center">
                    <span>{post.date}</span>
                    <span>{post.author}</span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-12 rounded-[24px] bg-[#0C3226] text-white p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 luxury-shadow-dark relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
          <div className="relative z-10">
            <h3 className="font-serif text-[28px] leading-tight">Subscribe to The Asjorax Letter</h3>
            <p className="text-white/70 text-sm mt-2 max-w-[400px]">Monthly board-level insight. No spam. Unsubscribe anytime.</p>
          </div>
          <div className="relative z-10 w-full lg:w-auto">
            <NewsletterForm compact />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
