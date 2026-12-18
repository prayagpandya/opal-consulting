import { connectDB } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const mongoose = await connectDB();
    await mongoose.connection.db?.admin().ping();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
