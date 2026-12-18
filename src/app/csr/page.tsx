"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { csrPillars } from "@/lib/data";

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

export default function CSRPage() {
  return (
    <div className="bg-[#FDFCF8]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0C3226]" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="relative mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="lg:col-span-7 text-white">
            <motion.h1 variants={fadeUp} className="font-serif text-[52px] lg:text-[84px] leading-[0.95] tracking-tight">Corporate Social <span className="italic font-light text-white/40">Responsibility</span></motion.h1>
            <motion.p variants={fadeUp} className="mt-4 text-white/70 max-w-[560px] text-[17px] leading-7">At Asjorax Consulting (OPC) Private Limited, Corporate Social Responsibility is an integral part of our organizational philosophy. We believe that responsible businesses create lasting value not only for their clients but also for employees, communities, industries, and society at large.</motion.p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="lg:col-span-5">
            <div className="rounded-[28px] overflow-hidden luxury-shadow-dark bg-white p-2 hover:scale-[1.02] transition duration-500">
              <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=60" alt="Community" className="w-full h-[360px] object-cover rounded-[20px]" />
              <div className="p-4">
                <div className="font-serif font-bold text-[#0C3226]">Our Vision</div>
                <div className="text-sm text-[#0C3226]/60 mt-1">To become a trusted organization that empowers businesses and develops human potential.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12 py-12 lg:py-20 grid lg:grid-cols-12 gap-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-4">
          <div className="sticky top-32">
            <motion.div variants={fadeUp} className="text-xl lg:text-2xl tracking-[0.14em] uppercase font-bold text-[#0C3226]">Our Mission</motion.div>
            <motion.p variants={fadeUp} className="mt-4 text-sm leading-6 text-[#0C3226]/60">Our mission is to create meaningful value by helping organizations improve performance, supporting professionals in achieving their career aspirations, and promoting responsible business practices that benefit society.</motion.p>
            <motion.p variants={fadeUp} className="mt-4 text-sm leading-6 text-[#0C3226]/60">We are committed to building stronger organizations, developing capable leaders, and fostering inclusive opportunities that contribute to national development.</motion.p>
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-8 space-y-8">
          <motion.div variants={fadeUp} className="text-xl lg:text-2xl tracking-[0.14em] uppercase font-bold text-[#0C3226]">Focus Areas</motion.div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: "Organizational Development", desc: "Strong organizations build strong economies. We support businesses in improving their structure, efficiency, leadership, and strategic planning." },
              { title: "Employment Generation", desc: "Employment is a strong driver of economic and social development. We help job seekers find meaningful opportunities." },
              { title: "Skill Development & Employability", desc: "Modern workplaces require continuous learning. We encourage candidates to develop technical knowledge and digital skills." },
              { title: "Community Development", desc: "We seek opportunities to contribute through initiatives that promote education, entrepreneurship, and financial awareness." },
              { title: "Entrepreneurship & MSME", desc: "Small and medium enterprises are vital. We aim to support entrepreneurs through strategic consulting and business planning." },
              { title: "Ethical Governance", desc: "Integrity forms the foundation of every service. We encourage responsible corporate governance and ethical decision-making." },
              { title: "Diversity, Equity & Inclusion", desc: "We promote workplaces where individuals are respected and provided equal opportunities regardless of background." },
              { title: "Environmental Responsibility", desc: "We recognize the importance of environmental stewardship and encourage responsible practices like paperless operations." },
            ].map((focus) => (
              <motion.div variants={fadeUp} key={focus.title} className="rounded-[24px] bg-white border border-black/5 p-6 luxury-shadow hover:-translate-y-1 transition duration-300">
                <div className="w-10 h-10 rounded-full bg-[#F6F3EE] grid place-items-center text-[#0C3226] text-lg font-bold">◈</div>
                <div className="mt-4 font-serif text-[18px] font-bold text-[#0C3226]">{focus.title}</div>
                <div className="mt-2 text-sm leading-6 text-[#0C3226]/70">{focus.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

    </div>
  );
}
