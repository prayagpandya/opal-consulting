import { NextResponse } from "next/server";
import { connectDB } from "@/db";
import { NewsletterSubscriber } from "@/db/models";
import { transporter } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const { adminSecret, subject, body } = await req.json();

    if (!process.env.ADMIN_SECRET || adminSecret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    if (!subject || !body) {
      return NextResponse.json({ ok: false, error: "Subject and body are required" }, { status: 400 });
    }

    await connectDB();
    const subscribers = await NewsletterSubscriber.find().lean();
    if (subscribers.length === 0) {
      return NextResponse.json({ ok: false, error: "No subscribers found" }, { status: 400 });
    }

    const emails = subscribers.map((s: any) => s.email);

    const html = `
      <div style="font-family: Georgia, serif; color: #0C3226; max-width: 640px; margin: 0 auto; padding: 24px;">
        <h2 style="margin-bottom: 16px;">${subject}</h2>
        <div style="font-family: Arial, sans-serif; font-size: 15px; line-height: 1.7; color: #334155; white-space: pre-line;">
          ${body}
        </div>
        <hr style="margin: 28px 0; border: none; border-top: 1px solid #e2e8f0;" />
        <p style="font-family: Arial, sans-serif; font-size: 12px; color: #64748b;">
          Asjorax Consulting (OPC) Private Limited • Strategic Solutions. Sustainable Growth.<br/>
          <a href="https://asjorax.com" style="color: #0C3226;">https://asjorax.com</a>
        </p>
      </div>
    `;

    for (const to of emails) {
      await transporter.sendMail({
        from: `"Asjorax Consulting" <${process.env.SMTP_USER}>`,
        replyTo: "asjad.alam@asjorax.com",
        to,
        subject,
        text: `${subject}\n\n${body}\n\n--\nAsjorax Consulting (OPC) Private Limited\nhttps://asjorax.com`,
        html,
      });
    }

    return NextResponse.json({ ok: true, count: emails.length });
  } catch (error) {
    console.error("Send newsletter error:", error);
    return NextResponse.json({ ok: false, error: "Failed to send newsletter" }, { status: 500 });
  }
}
