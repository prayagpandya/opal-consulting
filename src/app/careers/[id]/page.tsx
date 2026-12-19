import { jobs } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";
import JobApplicationForm from "@/components/JobApplicationForm";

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
      <section className="mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12 pt-10 pb-8">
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

      <section className="mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12 pb-16 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-8">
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

        <div className="lg:col-span-7">
          <JobApplicationForm jobId={job.id} jobTitle={job.title} />
        </div>
      </section>
    </div>
  );
}
