import { NextResponse } from "next/server";
import { connectDB } from "@/db";
import { Insight } from "@/db/models";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const docs = await Insight.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ ok: true, insights: docs });
  } catch (error) {
    console.error("Insights fetch error:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch insights" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!process.env.ADMIN_SECRET || body.adminSecret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const created = await Insight.create({
      slug,
      title: body.title,
      category: body.category || "HR & Talent Management",
      readTime: body.readTime || "4 min",
      date: body.date || "December 2026",
      author: body.author || "Asjad Alam",
      excerpt: body.excerpt,
      content: body.content,
      image:
        body.image ||
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&auto=format&fit=crop&q=60",
      featured: Boolean(body.featured),
    });

    return NextResponse.json({ ok: true, insight: created }, { status: 201 });
  } catch (error) {
    console.error("Insight create error:", error);
    return NextResponse.json({ ok: false, error: "Failed to create insight" }, { status: 500 });
  }
}
