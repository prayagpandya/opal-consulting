"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ContactForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  function validate(data: { name: string; email: string; phone: string }) {
    const errs: Record<string, string> = {};
    if (!/^[A-Za-z\s.'-]{2,60}$/.test(data.name.trim())) {
      errs.name = "Please enter a valid full name (2–60 letters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errs.email = "Please enter a valid work email address.";
    }
    if (!/^(\+?\d{1,3}[\s-]?)?\d{10}$/.test(data.phone.trim())) {
      errs.phone = "Please enter a valid 10-digit contact number.";
    }
    return errs;
  }

  function clearError(field: string) {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");

    const errs = validate({ name, email, phone });
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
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
        setServerError("Something went wrong. Please try again.");
      }
    } catch {
      setLoading(false);
      setServerError("Network error. Please try again.");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-[24px] bg-white text-[#0C3226] p-7 lg:p-8 space-y-4 luxury-shadow">
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Full name *</label>
          <input name="name" onChange={() => clearError("name")} placeholder="Jane Doe" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.name && <p className="mt-1 text-xs font-semibold text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Work email *</label>
          <input name="email" type="email" onChange={() => clearError("email")} placeholder="jane@company.com" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.email && <p className="mt-1 text-xs font-semibold text-red-600">{errors.email}</p>}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Contact No. *</label>
          <input name="phone" onChange={() => clearError("phone")} placeholder="+91 9876543210" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.phone && <p className="mt-1 text-xs font-semibold text-red-600">{errors.phone}</p>}
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Company</label>
          <input name="company" placeholder="Acme Holdings" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
      </div>
      <div>
        <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Role</label>
        <input name="role" placeholder="CEO, CHRO..." className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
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
      {serverError && <p className="text-xs font-semibold text-red-600 text-center">{serverError}</p>}
      <button disabled={loading} type="submit" className="w-full h-12 rounded-full bg-[#0C3226] text-white font-bold text-sm tracking-[0.06em] uppercase hover:bg-[#143D30] transition disabled:opacity-60">
        {loading ? "Sending..." : "Send message ↗"}
      </button>
      <div className="text-[11px] text-center text-[#0C3226]/50">By submitting, you agree to our Privacy Policy. We’ll be in touch within 3 hours.</div>
    </form>
  );
}
