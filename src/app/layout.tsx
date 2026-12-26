import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Asjorax Consulting — Strategic Solutions. Sustainable Growth.",
    template: "%s | Asjorax Consulting",
  },
  description: "Asjorax Consulting (OPC) Private Limited — Boutique consulting firm partnering with CEOs and boards across India — HR, payroll, compliance, talent, transformation, AI, and governance.",
  keywords: [
    "Asjorax Consulting",
    "HR Consulting India",
    "Payroll Management",
    "Compliance and Governance",
    "Recruitment and Talent Acquisition",
    "Business Advisory",
    "Leadership Development",
    "Digital Transformation",
  ],
  metadataBase: new URL("https://asjorax.com"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Asjorax Consulting",
    description: "Strategic Solutions. Sustainable Growth.",
    url: "https://asjorax.com",
    type: "website",
    locale: "en_IN",
    siteName: "Asjorax Consulting",
  },
  twitter: { card: "summary_large_image", title: "Asjorax Consulting", description: "Strategic Solutions. Sustainable Growth." },
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#FDFCF8] text-slate-900 antialiased selection:bg-[#0C3226] selection:text-white">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        {/* WhatsApp Floating Button */}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
