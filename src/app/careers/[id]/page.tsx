import { jobs } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return jobs.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const j = jobs.find((x) => x.id === id);
  return { title: j?.title || "Job" };
}

export default async function JobDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = jobs.find((j) => j.id === id);
  if (!job) notFound();

  return (
    <div className="bg-[#FDFCF8]">
      <section className="mx-auto max-w-[1120px] px-5 lg:px-8 pt-10 pb-8">
        <Link href="/careers" className="text-xs font-bold tracking-[0.14em] uppercase text-[#0C3226]/60 hover:text-[#0C3226]">
          ← All positions
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] tracking-[0.14em] uppercase font-bold text-[#0C3226]/40">
          <span className="px-3 py-1.5 rounded-full bg-[#0C3226] text-white">{job.dept}</span>
          <span>{job.type}</span>
          <span>•</span>
          <span>{job.exp}</span>
          <span>•</span>
          <span>{job.location}</span>
        </div>
        <h1 className="mt-4 font-serif text-[32px] lg:text-[44px] leading-[0.9] text-[#0C3226]">{job.title}</h1>
        <p className="mt-3 text-[#0C3226]/60 max-w-[720px]">
          {job.desc} You’ll partner directly with senior leaders, own outcomes, and be sponsored for growth at Asjorax Consulting.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="#apply" className="inline-flex bg-[#0C3226] text-white px-7 py-4 rounded-full font-bold text-sm">
            Apply now ↗
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 lg:px-8 pb-16 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-8">
          <div className="rounded-[20px] bg-white border border-black/5 p-7">
            <h2 className="font-serif text-xl font-bold text-[#0C3226]">The role</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[#0C3226]/70 list-disc list-inside">
              <li>Partner with leadership to diagnose, design, and deliver business and people solutions.</li>
              <li>Drive execution with clear milestones and measurable outcomes.</li>
              <li>Build strong client relationships and ensure sustainable adoption.</li>
              <li>Contribute to Asjorax Consulting’s growth and client excellence.</li>
            </ul>
          </div>

          <div className="rounded-[20px] bg-white border border-black/5 p-7">
            <h2 className="font-serif text-xl font-bold text-[#0C3226]">What we look for</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[#0C3226]/70 list-disc list-inside">
              {job.req.map((r) => (
                <li key={r}>{r}</li>
              ))}
              <li>Strong ownership, communication, and problem-solving mindset.</li>
              <li>Experience: {job.exp} • Location: {job.location}.</li>
            </ul>
          </div>

          <div className="rounded-[20px] bg-[#F6F3EE] p-7">
            <h2 className="font-serif text-xl font-bold text-[#0C3226]">Hiring Process</h2>
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              {["Screen", "Case", "Partners", "Offer"].map((s, i) => (
                <div key={s} className="rounded-xl bg-white p-4 border border-black/5">
                  <div className="w-8 h-8 rounded-full bg-[#0C3226] text-white grid place-items-center mx-auto text-xs font-bold">
                    {i + 1}
                  </div>
                  <div className="text-xs font-bold mt-2">{s}</div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#0C3226]/60">Average 2 weeks end-to-end. Transparent feedback at each stage.</p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <form id="apply" action="/thank-you" className="rounded-[24px] bg-white border border-black/5 p-7 sticky top-36 space-y-4 luxury-shadow">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#0C3226]">Apply for {job.title}</h3>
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

            <button type="submit" className="w-full h-12 rounded-full bg-[#0C3226] text-white font-bold text-sm hover:bg-[#143D30] transition">
              Submit application ↗
            </button>
            <div className="text-[11px] text-center text-[#0C3226]/50">We reply within 5 business days.</div>
          </form>
        </div>
      </section>
    </div>
  );
}
