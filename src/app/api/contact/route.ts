import { NextResponse } from "next/server";
import { connectDB } from "@/db";
import { ContactSubmission } from "@/db/models";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const submission = await ContactSubmission.create({
      name: body.name,
      email: body.email,
      phone: body.phone || "",
      company: body.company || "",
      role: body.role || "",
      topic: body.topic || "",
      message: body.message || "",
    });
    return NextResponse.json({ ok: true, id: submission._id }, { status: 201 });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json({ ok: false, error: "Failed to save contact submission" }, { status: 500 });
  }
}
