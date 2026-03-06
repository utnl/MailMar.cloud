import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore MailMar.cloud comprehensive email marketing services: campaign builder, automation workflows, contact list management, and real-time analytics dashboard.",
  keywords: [
    "email marketing services",
    "email automation",
    "campaign management",
    "email analytics",
    "list management",
    "email templates",
  ],
  alternates: {
    canonical: "https://mailmar.cloud/services",
  },
  openGraph: {
    title: "Our Services - MailMar.cloud",
    description:
      "Full-suite email marketing services: campaign builder, automation, analytics, and more.",
    url: "https://mailmar.cloud/services",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services - MailMar.cloud",
    description: "Full-suite email marketing services: campaign builder, automation, analytics, and more.",
  },
};

export default function ServicesPage() {
  return <ServicesContent />;
}
