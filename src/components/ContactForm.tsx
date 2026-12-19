"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ContactForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          company: formData.get("company"),
          role: formData.get("role"),
          topic: formData.get("topic"),
          message: formData.get("message"),
        }),
      });
      if (res.ok) {
        router.push("/thank-you");
      } else {
        setLoading(false);
        alert("Something went wrong. Please try again.");
      }
    } catch {
      setLoading(false);
      alert("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[24px] bg-white text-[#0C3226] p-7 lg:p-8 space-y-4 luxury-shadow">
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Full name *</label>
          <input required name="name" placeholder="Jane Doe" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Work email *</label>
          <input required name="email" type="email" placeholder="jane@company.com" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Company</label>
          <input name="company" placeholder="Acme Holdings" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Role</label>
          <input name="role" placeholder="CEO, CHRO..." className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
      </div>
      <div>
        <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">How can we help?</label>
        <select name="topic" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm bg-white">
          <option value="">Select topic</option>
          <option value="HR & Talent">HR & Talent</option>
          <option value="Payroll & Compliance">Payroll & Compliance</option>
          <option value="Strategy & Advisory">Strategy & Advisory</option>
          <option value="Digital & AI">Digital & AI</option>
          <option value="Operations">Operations</option>
        </select>
      </div>
      <div>
        <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Message</label>
        <textarea name="message" rows={4} placeholder="Tell us about your goals or challenges..." className="mt-1 w-full rounded-2xl border border-black/10 p-4 outline-none focus:border-[#0C3226] text-sm" />
      </div>
      <button disabled={loading} type="submit" className="w-full h-12 rounded-full bg-[#0C3226] text-white font-bold text-sm tracking-[0.06em] uppercase hover:bg-[#143D30] transition disabled:opacity-60">
        {loading ? "Sending..." : "Send message ↗"}
      </button>
      <div className="text-[11px] text-center text-[#0C3226]/50">By submitting, you agree to our Privacy Policy. We’ll be in touch within 3 hours.</div>
    </form>
  );
}
