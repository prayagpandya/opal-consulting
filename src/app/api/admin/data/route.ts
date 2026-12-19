import { NextResponse } from "next/server";
import { connectDB } from "@/db";
import { ContactSubmission, JobApplication, NewsletterSubscriber } from "@/db/models";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const secret = req.headers.get("x-admin-secret");
    if (!process.env.ADMIN_SECRET || secret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const [contacts, applications, subscribers] = await Promise.all([
      ContactSubmission.find().sort({ createdAt: -1 }).lean(),
      JobApplication.find().sort({ createdAt: -1 }).lean(),
      NewsletterSubscriber.find().sort({ createdAt: -1 }).lean(),
    ]);

    return NextResponse.json({ ok: true, contacts, applications, subscribers });
  } catch (error) {
    console.error("Admin data fetch error:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch admin data" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const secret = req.headers.get("x-admin-secret");
    if (!process.env.ADMIN_SECRET || secret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id, type } = await req.json();
    if (!id) {
      return NextResponse.json({ ok: false, error: "ID is required" }, { status: 400 });
    }

    await connectDB();
    if (type === "contact") {
      await ContactSubmission.findByIdAndDelete(id);
    } else {
      await JobApplication.findByIdAndDelete(id);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Admin delete error:", error);
    return NextResponse.json({ ok: false, error: "Failed to delete" }, { status: 500 });
  }
}
