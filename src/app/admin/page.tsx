"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        sessionStorage.setItem("asjorax_admin_secret", password);
        router.push("/admin/newsletter");
      } else {
        setError("Incorrect password. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#FDFCF8] min-h-[calc(100vh-108px)] flex items-center justify-center px-5">
      <form onSubmit={handleLogin} className="w-full max-w-[420px] rounded-[24px] bg-white border border-black/5 p-8 space-y-5 luxury-shadow">
        <div>
          <h1 className="font-serif text-[32px] leading-none text-[#0C3226]">Admin Access</h1>
          <p className="mt-2 text-sm text-[#0C3226]/60">Enter the admin password to continue.</p>
        </div>

        <div>
          <label className="text-xs font-bold tracking-[0.08em] uppercase text-[#0C3226]/60">Password *</label>
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            className="mt-1.5 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm"
          />
        </div>

        {error && <div className="text-xs font-semibold text-red-600">{error}</div>}

        <button
          disabled={loading}
          type="submit"
          className="w-full h-12 rounded-full bg-[#0C3226] text-white font-bold text-sm hover:bg-[#143D30] transition disabled:opacity-60"
        >
          {loading ? "Verifying..." : "Continue ↗"}
        </button>
      </form>
    </div>
  );
}
