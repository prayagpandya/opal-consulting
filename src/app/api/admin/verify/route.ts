import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { password } = await req.json();
    if (!process.env.ADMIN_SECRET || password !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ ok: false, error: "Invalid password" }, { status: 401 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
