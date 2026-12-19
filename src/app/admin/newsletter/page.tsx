"use client";
import { useState, useEffect, Fragment } from "react";
import { useRouter } from "next/navigation";

export default function AdminNewsletterPage() {
  const router = useRouter();
  const [adminSecret, setAdminSecret] = useState("");
  const [tab, setTab] = useState<"newsletter" | "insight" | "contacts" | "applications">("newsletter");

  // Data state
  const [contacts, setContacts] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);

  // Newsletter state
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [nlStatus, setNlStatus] = useState("");
  const [nlLoading, setNlLoading] = useState(false);

  // Insight state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("HR & Talent Management");
  const [readTime, setReadTime] = useState("4 min");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [author, setAuthor] = useState("Asjad Alam");
  const [image, setImage] = useState("https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&auto=format&fit=crop&q=60");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [inStatus, setInStatus] = useState("");
  const [inLoading, setInLoading] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("asjorax_admin_secret");
    if (!saved) {
      router.replace("/admin");
      return;
    }
    setAdminSecret(saved);
    fetch("/api/admin/data", {
      headers: { "x-admin-secret": saved },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) {
          setContacts(d.contacts || []);
          setApplications(d.applications || []);
          setSubscriberCount((d.subscribers || []).length);
        }
      })
      .catch(() => {});
  }, [router]);

  function openCvInNewTab(dataUrl: string) {
    fetch(dataUrl)
      .then((res) => res.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank", "noopener,noreferrer");
      })
      .catch(() => {});
  }

  async function handleDeleteApplication(id: string) {
    if (!confirm("Delete this job application?")) return;
    try {
      const res = await fetch("/api/admin/data", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": adminSecret,
        },
        body: JSON.stringify({ id, type: "application" }),
      });
      if (res.ok) {
        setApplications((prev) => prev.filter((a) => a._id !== id));
        if (expandedAppId === id) setExpandedAppId(null);
      }
    } catch {}
  }

  async function handleSendNewsletter(e: React.FormEvent) {
    e.preventDefault();
    setNlLoading(true);
    setNlStatus("");
    try {
      const res = await fetch("/api/newsletter/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminSecret, subject, body }),
      });
      const data = await res.json();
      if (res.ok) {
        setNlStatus(`Sent successfully to ${data.count} subscriber(s).`);
        setSubject("");
        setBody("");
      } else {
        setNlStatus(data.error || "Failed to send.");
      }
    } catch {
      setNlStatus("Network error.");
    } finally {
      setNlLoading(false);
    }
  }

  async function handleAddInsight(e: React.FormEvent) {
    e.preventDefault();
    setInLoading(true);
    setInStatus("");
    try {
      const res = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminSecret,
          title,
          category,
          readTime,
          date,
          author,
          image,
          excerpt,
          content,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setInStatus(`Published "${data.insight.title}"!`);
        setTitle("");
        setExcerpt("");
        setContent("");
      } else {
        setInStatus(data.error || "Failed to publish.");
      }
    } catch {
      setInStatus("Network error.");
    } finally {
      setInLoading(false);
    }
  }

  return (
    <div className="bg-[#FDFCF8] min-h-screen pt-16 pb-20 px-5 lg:px-8">
      <div className="mx-auto max-w-[1200px] space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-[36px] lg:text-[48px] leading-none text-[#0C3226]">Admin Panel</h1>
            <p className="mt-2 text-sm text-[#0C3226]/60">Manage newsletters, insights, contact inquiries, and job applications.</p>
          </div>
          <div className="flex gap-3 text-xs font-bold">
            <span className="px-4 py-2 rounded-full bg-white border border-black/10 text-[#0C3226]">{subscriberCount} Subscribers</span>
            <span className="px-4 py-2 rounded-full bg-white border border-black/10 text-[#0C3226]">{contacts.length} Contacts</span>
            <span className="px-4 py-2 rounded-full bg-white border border-black/10 text-[#0C3226]">{applications.length} Applications</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {[
            { id: "newsletter", label: "Send Newsletter" },
            { id: "insight", label: "Add Insight" },
            { id: "contacts", label: `Contacted Users (${contacts.length})` },
            { id: "applications", label: `Job Applications (${applications.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as any)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition ${
                tab === t.id ? "bg-[#0C3226] text-white" : "bg-white border border-black/10 text-[#0C3226]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "newsletter" && (
          <form onSubmit={handleSendNewsletter} className="rounded-[24px] bg-white border border-black/5 p-7 space-y-4 luxury-shadow">
            <h2 className="font-serif text-2xl text-[#0C3226]">Send Newsletter</h2>
            <div>
              <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Subject *</label>
              <input required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Monthly Insights — December 2026" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Message Body *</label>
              <textarea required rows={8} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write your newsletter content here..." className="mt-1 w-full rounded-2xl border border-black/10 p-4 outline-none focus:border-[#0C3226] text-sm" />
            </div>
            <button disabled={nlLoading} type="submit" className="w-full h-12 rounded-full bg-[#0C3226] text-white font-bold text-sm hover:bg-[#143D30] transition disabled:opacity-60">
              {nlLoading ? "Sending..." : "Send to All Subscribers ↗"}
            </button>
            {nlStatus && <div className="text-sm font-semibold text-[#0C3226]">{nlStatus}</div>}
          </form>
        )}

        {tab === "insight" && (
          <form onSubmit={handleAddInsight} className="rounded-[24px] bg-white border border-black/5 p-7 space-y-4 luxury-shadow">
            <h2 className="font-serif text-2xl text-[#0C3226]">Add New Insight</h2>
            <div>
              <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Title *</label>
              <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Article title" className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Category *</label>
                <select required value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm bg-white">
                  <option value="HR & Talent Management">HR & Talent Management</option>
                  <option value="Payroll Management">Payroll Management</option>
                  <option value="Statutory Compliance">Statutory Compliance</option>
                  <option value="Performance Management">Performance Management</option>
                  <option value="Business Strategy">Business Strategy</option>
                  <option value="Leadership">Leadership</option>
                  <option value="Operations">Operations</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Read Time</label>
                <input value={readTime} onChange={(e) => setReadTime(e.target.value)} className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Date *</label>
                <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
              </div>
              <div>
                <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Author</label>
                <input value={author} onChange={(e) => setAuthor(e.target.value)} className="mt-1 w-full h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Image (URL or Upload File)</label>
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Paste image URL..." className="w-full sm:flex-1 h-11 rounded-full border border-black/10 px-4 outline-none focus:border-[#0C3226] text-sm" />
                <label className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-[#0C3226] text-white text-xs font-bold hover:bg-[#143D30] transition cursor-pointer shrink-0">
                  Upload Image ↗
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = () => {
                        if (typeof reader.result === "string") setImage(reader.result);
                      };
                      reader.readAsDataURL(file);
                    }}
                    className="hidden"
                  />
                </label>
              </div>
              {image && (
                <div className="mt-2 w-64 aspect-[16/9] rounded-xl overflow-hidden border border-black/10 bg-[#F6F3EE]">
                  <img src={image} alt="Insight preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            <div>
              <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Excerpt *</label>
              <textarea required rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Short summary shown on the card..." className="mt-1 w-full rounded-2xl border border-black/10 p-4 outline-none focus:border-[#0C3226] text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold tracking-[0.06em] uppercase text-[#0C3226]/60">Full Content *</label>
              <textarea required rows={6} value={content} onChange={(e) => setContent(e.target.value)} placeholder="Full article content..." className="mt-1 w-full rounded-2xl border border-black/10 p-4 outline-none focus:border-[#0C3226] text-sm" />
            </div>
            <button disabled={inLoading} type="submit" className="w-full h-12 rounded-full bg-[#0C3226] text-white font-bold text-sm hover:bg-[#143D30] transition disabled:opacity-60">
              {inLoading ? "Publishing..." : "Publish Insight ↗"}
            </button>
            {inStatus && <div className="text-sm font-semibold text-[#0C3226]">{inStatus}</div>}
          </form>
        )}

        {tab === "contacts" && (
          <div className="space-y-4">
            {contacts.length === 0 ? (
              <div className="rounded-2xl bg-white border border-black/5 p-8 text-center text-sm text-[#0C3226]/60">No contact inquiries yet.</div>
            ) : (
              contacts.map((c) => (
                <div key={c._id} className="rounded-2xl bg-white border border-black/5 p-6 luxury-shadow space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-serif text-lg font-bold text-[#0C3226]">{c.name}</div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F6F3EE] text-[#0C3226]">{c.topic || "General"}</span>
                  </div>
                  <div className="text-xs text-[#0C3226]/70 flex flex-wrap gap-4">
                    <span>Email: <strong>{c.email}</strong></span>
                    {c.phone && <span>Phone: <strong>{c.phone}</strong></span>}
                    {c.company && <span>Company: <strong>{c.company}</strong></span>}
                    {c.role && <span>Role: <strong>{c.role}</strong></span>}
                  </div>
                  {c.message && <p className="text-sm text-[#0C3226]/80 pt-2 border-t border-black/5">{c.message}</p>}
                </div>
              ))
            )}
          </div>
        )}

        {tab === "applications" && (
          <div className="rounded-[24px] bg-white border border-black/5 overflow-hidden luxury-shadow">
            {applications.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#0C3226]/60">No job applications yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-black/10 bg-[#F6F3EE] text-[11px] font-bold tracking-[0.08em] uppercase text-[#0C3226]/70">
                      <th className="py-4 px-6">Name</th>
                      <th className="py-4 px-6">Role</th>
                      <th className="py-4 px-6">Email</th>
                      <th className="py-4 px-6">Phone</th>
                      <th className="py-4 px-6">Experience</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((a) => {
                      const isExpanded = expandedAppId === a._id;
                      return (
                        <Fragment key={a._id}>
                          <tr
                            onClick={() => setExpandedAppId(isExpanded ? null : a._id)}
                            className="border-b border-black/5 hover:bg-[#FDFCF8] cursor-pointer transition"
                          >
                            <td className="py-5 px-6 font-bold text-[#0C3226]">{a.name}</td>
                            <td className="py-5 px-6">
                              <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#0C3226] text-white">{a.jobTitle}</span>
                            </td>
                            <td className="py-5 px-6 text-[#0C3226]/80">{a.email}</td>
                            <td className="py-5 px-6 text-[#0C3226]/80">{a.phone}</td>
                            <td className="py-5 px-6 text-[#0C3226]/80">
                              {/year/i.test(a.totalExperience || "") ? a.totalExperience : `${a.totalExperience} Years`}
                            </td>
                            <td className="py-5 px-6 text-right space-x-2 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                              {a.cvData && (
                                <a
                                  href={a.cvData}
                                  download={a.cvFileName || "cv.pdf"}
                                  className="inline-block px-3 py-1 rounded-full bg-[#F6F3EE] text-[#0C3226] text-xs font-bold hover:bg-[#0C3226] hover:text-white transition"
                                >
                                  PDF ↓
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteApplication(a._id)}
                                className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold hover:bg-red-600 hover:text-white transition"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                          {isExpanded && (
                            <tr key={`${a._id}-details`} className="bg-[#F6F3EE]/60 border-b border-black/5">
                              <td colSpan={6} className="p-5">
                                <div className="grid sm:grid-cols-3 gap-3 text-xs text-[#0C3226]/80">
                                  <div><strong>Qualification:</strong> {a.highestQualification}</div>
                                  <div><strong>Organization:</strong> {a.organization}</div>
                                  <div><strong>Notice Period:</strong> {/day|immediate|month/i.test(a.noticePeriod || "") ? a.noticePeriod : `${a.noticePeriod} Days`}</div>
                                  <div><strong>Current Salary:</strong> {/lpa/i.test(a.currentSalary || "") ? a.currentSalary : `${a.currentSalary} LPA`}</div>
                                  <div><strong>Expected Salary:</strong> {/lpa/i.test(a.expectedSalary || "") ? a.expectedSalary : `${a.expectedSalary} LPA`}</div>
                                  <div><strong>Address:</strong> {a.currentAddress}</div>
                                  <div className="sm:col-span-3"><strong>Reason of Change:</strong> {a.reasonOfChange}</div>
                                  {a.cvFileName && (
                                    <div className="sm:col-span-3 flex flex-wrap items-center gap-3 pt-1">
                                      <span>
                                        <strong>CV:</strong>{" "}
                                        {a.cvData ? (
                                          <button
                                            type="button"
                                            onClick={() => openCvInNewTab(a.cvData)}
                                            className="underline font-bold text-[#0C3226] hover:text-emerald-700"
                                          >
                                            {a.cvFileName} ↗
                                          </button>
                                        ) : (
                                          <span>{a.cvFileName}</span>
                                        )}
                                      </span>
                                      {a.cvData && (
                                        <>
                                          <button type="button" onClick={() => openCvInNewTab(a.cvData)} className="px-3 py-1 rounded-full bg-[#0C3226] text-white font-bold">Open CV ↗</button>
                                          <a href={a.cvData} download={a.cvFileName || "cv.pdf"} className="px-3 py-1 rounded-full bg-white border border-black/15 text-[#0C3226] font-bold">Download CV ↓</a>
                                        </>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
