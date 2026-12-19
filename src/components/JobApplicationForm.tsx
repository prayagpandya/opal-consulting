"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function JobApplicationForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const cvFile = formData.get("cv") as File | null;

    try {
      const res = await fetch("/api/careers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId,
          jobTitle,
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          highestQualification: formData.get("highestQualification"),
          totalExperience: formData.get("totalExperience"),
          organization: formData.get("organization"),
          currentAddress: formData.get("currentAddress"),
          currentSalary: formData.get("currentSalary"),
          expectedSalary: formData.get("expectedSalary"),
          noticePeriod: formData.get("noticePeriod"),
          reasonOfChange: formData.get("reasonOfChange"),
          cvFileName: cvFile && cvFile.name ? cvFile.name : "",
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
    <form id="apply" onSubmit={handleSubmit} className="rounded-[24px] bg-white border border-black/5 p-7 sticky top-36 space-y-4 luxury-shadow">
      <div>
        <h3 className="font-serif text-2xl font-bold text-[#0C3226]">Apply for {jobTitle}</h3>
        <p className="text-xs text-[#0C3226]/60 mt-1">Please fill in your candidate details below.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Name *</label>
          <input required name="name" placeholder="Full name" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Email *</label>
          <input required type="email" name="email" placeholder="you@example.com" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Phone *</label>
          <input required name="phone" placeholder="+91 9876543210" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Highest Qualification *</label>
          <input required name="highestQualification" placeholder="e.g. MBA, B.Tech, B.Com" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Total Professional Experience *</label>
          <input required name="totalExperience" placeholder="e.g. 3 years" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Current / Last Organization *</label>
          <input required name="organization" placeholder="Company name" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Current Address *</label>
        <input required name="currentAddress" placeholder="Street, City, State, PIN" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Current Salary *</label>
          <input required name="currentSalary" placeholder="e.g. 6 LPA" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Expected Salary *</label>
          <input required name="expectedSalary" placeholder="e.g. 8 LPA" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Notice Period *</label>
          <input required name="noticePeriod" placeholder="e.g. Immediate / 30 days" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Reason Of Change *</label>
        <textarea required name="reasonOfChange" placeholder="Briefly describe your reason for change..." rows={3} className="mt-1 w-full rounded-2xl border border-black/10 p-4 outline-none focus:border-[#0C3226] text-sm" />
      </div>

      <div className="rounded-xl border border-dashed border-black/20 p-5 text-center bg-[#F6F3EE]">
        <div className="text-sm font-bold">Upload CV</div>
        <div className="text-xs text-[#0C3226]/60">PDF, max 5MB</div>
        <input type="file" name="cv" accept=".pdf,.doc,.docx" className="mt-3 text-xs" />
      </div>

      <button disabled={loading} type="submit" className="w-full h-12 rounded-full bg-[#0C3226] text-white font-bold text-sm hover:bg-[#143D30] transition disabled:opacity-60">
        {loading ? "Submitting..." : "Submit application ↗"}
      </button>
      <div className="text-[11px] text-center text-[#0C3226]/50">We reply within 5 business days.</div>
    </form>
  );
}
