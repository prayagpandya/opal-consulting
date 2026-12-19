import { industries } from "@/lib/data";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="bg-[#FDFCF8]">
      <section className="relative overflow-hidden bg-[#0C3226] text-white">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop&q=60" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C3226] via-[#0C3226]/90 to-[#0C3226]/40" />
        <div className="relative mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12 py-14 lg:py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h1 className="font-serif text-[42px] lg:text-[56px] leading-[0.9]">Let’s talk<br /><span className="italic font-light text-white/80">about your</span><br />next chapter.</h1>
            <p className="mt-4 text-white/70 max-w-[520px] text-[16px] leading-7">A 30-minute discovery with a Partner. No pitch. Bring your thorniest problem — leave with clarity and next steps. Avg. response 3 hours.</p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4 max-w-[520px]">
              <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/10 p-5">
                <div className="text-xs tracking-[0.14em] uppercase font-bold text-white/60">Email</div>
                <div className="font-bold mt-1">asjad.alam@asjorax.com</div>
                <div className="text-xs text-white/60">We read every email.</div>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/10 p-5">
                <div className="text-xs tracking-[0.14em] uppercase font-bold text-white/60">Phone</div>
                <div className="font-bold mt-1">+91 8750112578</div>
                <div className="font-bold mt-0.5">+91 8796659492</div>
                <div className="text-xs text-white/60 mt-1">PAN India Service</div>
              </div>
              <div className="sm:col-span-2 rounded-2xl bg-white/10 backdrop-blur border border-white/10 p-5">
                <div className="text-xs tracking-[0.14em] uppercase font-bold text-white/60">Our Office — Asjorax Consulting (OPC) Private Limited</div>
                <div className="font-bold mt-1">Swaraj Puri Road, Near Fire Station, Gaya, Bihar – 823001, India.</div>
                <div className="text-xs text-white/70 mt-1">Service Coverage: Serving Businesses Across India (PAN India).</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 lg:px-8 xl:px-12 py-12">
        <div className="rounded-[24px] overflow-hidden bg-[#F6F3EE] border border-black/5 grid lg:grid-cols-2">
          <div className="p-8 lg:p-10">
            <h3 className="font-serif text-[24px] text-[#0C3226]">Frequently Asked</h3>
            <div className="mt-6 space-y-3">
              {[
                ["How quickly can we start?", "Discovery this week, sprint next week. Typical kickoff in 7–10 days."],
                ["Do you work on success fees?", "Yes — fixed + success for growth, search, and turnaround engagements."],
                ["Will we get a partner?", "Always. Partner on the work, every day. No bait-and-switch."],
              ].map(([q,a])=>(
                <details key={q} className="group rounded-xl bg-white border border-black/5 p-4 open:shadow">
                  <summary className="list-none flex justify-between font-semibold text-sm cursor-pointer">{q}<span className="group-open:rotate-45 transition">+</span></summary>
                  <div className="text-sm text-[#0C3226]/60 mt-2">{a}</div>
                </details>
              ))}
            </div>
          </div>
          <div className="relative min-h-[320px] bg-[#0C3226]">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=60" alt="Map" className="absolute inset-0 w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C3226]/80 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white p-5">
              <div className="font-bold text-[#0C3226]">Visit our studios</div>
              <div className="text-sm text-[#0C3226]/60">Book a studio tour — see how we work, from control tower to academy.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
