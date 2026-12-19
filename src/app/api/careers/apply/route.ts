import { NextResponse } from "next/server";
import { connectDB } from "@/db";
import { JobApplication } from "@/db/models";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const application = await JobApplication.create({
      jobId: body.jobId,
      jobTitle: body.jobTitle,
      name: body.name,
      email: body.email,
      phone: body.phone,
      highestQualification: body.highestQualification,
      totalExperience: body.totalExperience,
      organization: body.organization,
      currentAddress: body.currentAddress,
      currentSalary: body.currentSalary,
      expectedSalary: body.expectedSalary,
      noticePeriod: body.noticePeriod,
      reasonOfChange: body.reasonOfChange,
      cvFileName: body.cvFileName || "",
      cvData: body.cvData || "",
    });
    return NextResponse.json({ ok: true, id: application._id }, { status: 201 });
  } catch (error: any) {
    console.error("Job application error:", error);
    return NextResponse.json(
      { ok: false, error: error?.message || "Failed to save job application" },
      { status: 500 }
    );
  }
}
