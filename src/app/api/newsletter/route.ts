import { NextResponse } from "next/server";
import { connectDB } from "@/db";
import { NewsletterSubscriber } from "@/db/models";
import { transporter } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { email } = await req.json();
    if (!email) {
      return NextResponse.json({ ok: false, error: "Email is required" }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();
    await NewsletterSubscriber.findOneAndUpdate(
      { email: cleanEmail },
      { email: cleanEmail },
      { upsert: true, new: true }
    );

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        await transporter.sendMail({
          from: `"Asjorax Consulting" <${process.env.SMTP_USER}>`,
          to: cleanEmail,
          subject: "Welcome to The Asjorax Letter",
          html: `
            <div style="font-family: Georgia, serif; color: #0C3226; max-width: 600px; margin: 0 auto; padding: 24px;">
              <h2 style="margin-bottom: 12px;">Welcome to The Asjorax Letter</h2>
              <p style="font-family: Arial, sans-serif; font-size: 15px; line-height: 1.6; color: #334155;">
                Thank you for subscribing to <strong>Asjorax Consulting (OPC) Private Limited</strong>.
                You will receive our monthly insights on HR, Recruitment, Payroll Management, Statutory Compliance, and Business Strategy.
              </p>
              <p style="font-family: Arial, sans-serif; font-size: 13px; color: #64748b; margin-top: 24px;">
                Strategic Solutions. Sustainable Growth.<br/>
                <a href="https://asjorax.com" style="color: #0C3226;">https://asjorax.com</a>
              </p>
            </div>
          `,
        });
      } catch (mailErr) {
        console.error("Welcome email error:", mailErr);
      }
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error: any) {
    console.error("Newsletter error:", error);
    return NextResponse.json({ ok: false, error: error?.message || "Failed to subscribe" }, { status: 500 });
  }
}
