"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function JobApplicationForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  function validate(v: Record<string, string>) {
    const errs: Record<string, string> = {};
    if (!/^[A-Za-z\s.'-]{2,60}$/.test(v.name)) errs.name = "Enter a valid name (2–60 letters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errs.email = "Enter a valid email address.";
    if (!/^(\+?\d{1,3}[\s-]?)?\d{10}$/.test(v.phone)) errs.phone = "Enter a valid 10-digit phone number.";
    if (!/^[A-Za-z0-9\s.,()&-]{2,60}$/.test(v.highestQualification)) errs.highestQualification = "Enter a valid qualification.";
    if (!/^\d+(\.\d+)?(\s*(years?|yrs?))?$/i.test(v.totalExperience)) errs.totalExperience = "Enter experience in years (e.g. 3 or 3.5 years).";
    if (!/^[A-Za-z0-9\s.,&'-]{2,80}$/.test(v.organization)) errs.organization = "Enter a valid organization name.";
    if (!/^.{5,200}$/.test(v.currentAddress)) errs.currentAddress = "Enter a valid address (5–200 characters).";
    if (!/^\d+(\.\d+)?(\s*lpa)?$/i.test(v.currentSalary)) errs.currentSalary = "Enter salary in LPA (e.g. 6 or 6.5 LPA).";
    if (!/^\d+(\.\d+)?(\s*lpa)?$/i.test(v.expectedSalary)) errs.expectedSalary = "Enter expected salary in LPA (e.g. 8 or 8.5 LPA).";
    if (!/^(immediate|\d+\s*(days?|months?)?)$/i.test(v.noticePeriod)) errs.noticePeriod = "Enter Immediate or days/months (e.g. 30 days).";
    if (v.reasonOfChange.length < 3) errs.reasonOfChange = "Please enter your reason for change.";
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

    const values = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      highestQualification: String(formData.get("highestQualification") || "").trim(),
      totalExperience: String(formData.get("totalExperience") || "").trim(),
      organization: String(formData.get("organization") || "").trim(),
      currentAddress: String(formData.get("currentAddress") || "").trim(),
      currentSalary: String(formData.get("currentSalary") || "").trim(),
      expectedSalary: String(formData.get("expectedSalary") || "").trim(),
      noticePeriod: String(formData.get("noticePeriod") || "").trim(),
      reasonOfChange: String(formData.get("reasonOfChange") || "").trim(),
    };

    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    const cvFile = formData.get("cv") as File | null;
    let cvData = "";
    if (cvFile && cvFile.size > 0) {
      cvData = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
        reader.onerror = () => resolve("");
        reader.readAsDataURL(cvFile);
      });
    }

    try {
      const res = await fetch("/api/careers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId,
          jobTitle,
          ...values,
          cvFileName: cvFile && cvFile.name ? cvFile.name : "",
          cvData,
        }),
      });
      if (res.ok) {
        router.push("/thank-you");
      } else {
        const data = await res.json().catch(() => ({}));
        setLoading(false);
        setServerError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setLoading(false);
      setServerError("Network error. Please try again.");
    }
  }

  return (
    <form noValidate id="apply" onSubmit={handleSubmit} className="rounded-[24px] bg-white border border-black/5 p-7 sticky top-36 space-y-4 luxury-shadow">
      <div>
        <h3 className="font-serif text-2xl font-bold text-[#0C3226]">Apply for {jobTitle}</h3>
        <p className="text-xs text-[#0C3226]/60 mt-1">Please fill in your candidate details below.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Name *</label>
          <input name="name" onChange={() => clearError("name")} placeholder="Full name" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.name && <p className="mt-1 text-xs font-semibold text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Email *</label>
          <input type="email" name="email" onChange={() => clearError("email")} placeholder="you@example.com" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.email && <p className="mt-1 text-xs font-semibold text-red-600">{errors.email}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Phone *</label>
          <input name="phone" onChange={() => clearError("phone")} placeholder="+91 9876543210" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.phone && <p className="mt-1 text-xs font-semibold text-red-600">{errors.phone}</p>}
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Highest Qualification *</label>
          <input name="highestQualification" onChange={() => clearError("highestQualification")} placeholder="e.g. MBA, B.Tech, B.Com" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.highestQualification && <p className="mt-1 text-xs font-semibold text-red-600">{errors.highestQualification}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Total Experience *</label>
          <input name="totalExperience" onChange={() => clearError("totalExperience")} placeholder="e.g. 3 years" className="mt-1.5 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.totalExperience && <p className="mt-1 text-xs font-semibold text-red-600">{errors.totalExperience}</p>}
        </div>
        <div>
          <label className="block text-[11px] font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Current / Last Organization *</label>
          <input name="organization" onChange={() => clearError("organization")} placeholder="Company name" className="mt-1.5 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.organization && <p className="mt-1 text-xs font-semibold text-red-600">{errors.organization}</p>}
        </div>
      </div>

      <div>
        <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Current Address *</label>
        <input name="currentAddress" onChange={() => clearError("currentAddress")} placeholder="Street, City, State, PIN" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
        {errors.currentAddress && <p className="mt-1 text-xs font-semibold text-red-600">{errors.currentAddress}</p>}
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Current Salary *</label>
          <input name="currentSalary" onChange={() => clearError("currentSalary")} placeholder="e.g. 6 LPA" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.currentSalary && <p className="mt-1 text-xs font-semibold text-red-600">{errors.currentSalary}</p>}
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Expected Salary *</label>
          <input name="expectedSalary" onChange={() => clearError("expectedSalary")} placeholder="e.g. 8 LPA" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.expectedSalary && <p className="mt-1 text-xs font-semibold text-red-600">{errors.expectedSalary}</p>}
        </div>
        <div>
          <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Notice Period *</label>
          <input name="noticePeriod" onChange={() => clearError("noticePeriod")} placeholder="e.g. Immediate / 30 days" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
          {errors.noticePeriod && <p className="mt-1 text-xs font-semibold text-red-600">{errors.noticePeriod}</p>}
        </div>
      </div>

      <div>
        <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Reason Of Change *</label>
        <textarea name="reasonOfChange" onChange={() => clearError("reasonOfChange")} placeholder="Briefly describe your reason for change..." rows={3} className="mt-1 w-full rounded-2xl border border-black/10 p-4 outline-none focus:border-[#0C3226] text-sm" />
        {errors.reasonOfChange && <p className="mt-1 text-xs font-semibold text-red-600">{errors.reasonOfChange}</p>}
      </div>

      <label className="block rounded-xl border border-dashed border-black/20 p-5 text-center bg-[#F6F3EE] cursor-pointer hover:border-[#0C3226]/40 transition">
        <div className="text-sm font-bold">Upload CV</div>
        <div className="text-xs text-[#0C3226]/60">PDF, max 5MB</div>
        <input type="file" name="cv" accept=".pdf,.doc,.docx" className="mt-3 text-xs cursor-pointer" />
      </label>

      {serverError && <p className="text-xs font-semibold text-red-600 text-center">{serverError}</p>}

      <button disabled={loading} type="submit" className="w-full h-12 rounded-full bg-[#0C3226] text-white font-bold text-sm hover:bg-[#143D30] transition disabled:opacity-60">
        {loading ? "Submitting..." : "Submit application ↗"}
      </button>
      <div className="text-[11px] text-center text-[#0C3226]/50">We reply within 5 business days.</div>
    </form>
  );
}
