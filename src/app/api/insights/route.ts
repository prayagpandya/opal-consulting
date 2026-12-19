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
