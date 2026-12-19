"use client";
import { useState } from "react";

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "flex gap-2 w-full lg:w-auto" : "flex flex-col sm:flex-row gap-3 w-full"}>
      <input
        required
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (status !== "idle") setStatus("idle");
        }}
        placeholder="Work email"
        className={
          compact
            ? "h-12 rounded-full bg-white/10 border border-white/20 px-5 text-sm placeholder:text-white/50 outline-none flex-1 lg:w-[260px] text-white"
            : "flex-1 h-[52px] rounded-full bg-white/10 border border-white/10 px-6 placeholder:text-white/40 outline-none focus:border-white/30 focus:bg-white/15 transition backdrop-blur text-white"
        }
      />
      <button
        disabled={status === "loading"}
        type="submit"
        className={
          compact
            ? "h-12 px-6 rounded-full bg-white text-[#0C3226] font-bold text-sm hover:bg-gray-100 transition shadow-md disabled:opacity-60"
            : "h-[52px] px-8 rounded-full bg-white text-[#08231A] font-bold text-sm tracking-[0.06em] uppercase hover:bg-white/90 transition disabled:opacity-60"
        }
      >
        {status === "loading" ? "Saving..." : status === "success" ? "Subscribed ✓" : "Subscribe ↗"}
      </button>
    </form>
  );
}
