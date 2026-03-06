import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MailMar.cloud \u2014 our story, mission, core values, and the passionate team building the most intuitive email marketing platform since 2020.",
  keywords: [
    "about mailmar",
    "email marketing company",
    "mailmar team",
    "mailmar story",
    "email marketing platform",
  ],
  alternates: {
    canonical: "https://mailmar.cloud/about",
  },
  openGraph: {
    title: "About Us - MailMar.cloud",
    description:
      "Learn about our story, mission, and the team behind MailMar.cloud.",
    url: "https://mailmar.cloud/about",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us - MailMar.cloud",
    description: "Learn about our story, mission, and the team behind MailMar.cloud.",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
