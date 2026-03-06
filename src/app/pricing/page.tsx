import type { Metadata } from "next";
import PricingContent from "./PricingContent";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Explore MailMar.cloud simple and transparent pricing plans. Choose from Starter, Pro, or Enterprise — no hidden fees, cancel anytime.",
  keywords: [
    "email marketing pricing",
    "mailmar pricing",
    "email marketing plans",
    "affordable email marketing",
  ],
  alternates: {
    canonical: "https://mailmar.cloud/pricing",
  },
  openGraph: {
    title: "Pricing Plans - MailMar.cloud",
    description:
      "Simple, transparent pricing for businesses of all sizes. Start free, upgrade as you grow.",
    url: "https://mailmar.cloud/pricing",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing Plans - MailMar.cloud",
    description: "Simple, transparent pricing for businesses of all sizes.",
  },
};

export default function PricingPage() {
  return <PricingContent />;
}
