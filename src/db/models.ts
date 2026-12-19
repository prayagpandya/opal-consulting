import { Schema, models, model } from "mongoose";

const InsightSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    readTime: { type: String, default: "4 min" },
    date: { type: String, required: true },
    author: { type: String, default: "Asjad Alam" },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, required: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const ContactSubmissionSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    company: { type: String, default: "" },
    role: { type: String, default: "" },
    topic: { type: String, default: "" },
    message: { type: String, default: "" },
  },
  { timestamps: true }
);

const JobApplicationSchema = new Schema(
  {
    jobId: { type: String, required: true },
    jobTitle: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    phone: { type: String, required: true },
    highestQualification: { type: String, required: true },
    totalExperience: { type: String, required: true },
    organization: { type: String, required: true },
    currentAddress: { type: String, required: true },
    currentSalary: { type: String, required: true },
    expectedSalary: { type: String, required: true },
    noticePeriod: { type: String, required: true },
    reasonOfChange: { type: String, required: true },
    cvFileName: { type: String, default: "" },
    cvData: { type: String, default: "" },
  },
  { timestamps: true }
);

const NewsletterSubscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export const Insight = models.Insight || model("Insight", InsightSchema);
export const ContactSubmission =
  models.ContactSubmission || model("ContactSubmission", ContactSubmissionSchema);
if (models.JobApplication && !models.JobApplication.schema.path("cvData")) {
  delete models.JobApplication;
}

export const JobApplication =
  models.JobApplication || model("JobApplication", JobApplicationSchema);
export const NewsletterSubscriber =
  models.NewsletterSubscriber || model("NewsletterSubscriber", NewsletterSubscriberSchema);
