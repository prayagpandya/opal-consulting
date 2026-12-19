"use client";
import { useState } from "react";

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [showPopup, setShowPopup] = useState(false);
  const [popupMsg, setPopupMsg] = useState("");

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
        setPopupMsg("You're subscribed to The Asjorax Letter! Please check your inbox for our welcome email.");
        setShowPopup(true);
      } else {
        setStatus("error");
        setPopupMsg("Something went wrong. Please try again.");
        setShowPopup(true);
      }
    } catch {
      setStatus("error");
      setPopupMsg("Network error. Please try again.");
      setShowPopup(true);
    }
  }

  return (
    <>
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
          {status === "loading" ? "Saving..." : "Subscribe ↗"}
        </button>
      </form>

      {showPopup && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-7 text-[#0C3226] shadow-2xl border border-black/10 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#0C3226] text-white grid place-items-center mx-auto text-lg">
              {status === "success" ? "✓" : "!"}
            </div>
            <h3 className="font-serif text-2xl font-bold">
              {status === "success" ? "Subscription Confirmed" : "Subscription Failed"}
            </h3>
            <p className="text-sm text-[#0C3226]/70 leading-6">{popupMsg}</p>
            <button
              type="button"
              onClick={() => setShowPopup(false)}
              className="mt-2 inline-flex items-center justify-center bg-[#0C3226] text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-[#143D30] transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
