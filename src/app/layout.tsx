import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mailmar.cloud"),
  title: {
    default: "MailMar.cloud - Professional Cloud Email Marketing Platform",
    template: "%s | MailMar.cloud",
  },
  description:
    "MailMar.cloud helps businesses create, automate, and optimize email marketing campaigns at scale. Trusted by 5,000+ companies worldwide.",
  keywords: [
    "email marketing",
    "mailmar",
    "cloud email",
    "email automation",
    "marketing platform",
    "newsletter",
    "email campaigns",
    "drip campaigns",
    "email analytics",
  ],
  authors: [{ name: "MailMar Team", url: "https://mailmar.cloud" }],
  creator: "MailMar Team",
  publisher: "MailMar.cloud",
  category: "Technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://mailmar.cloud",
  },
  icons: {
    icon: [
      { url: "/logo (2).png", type: "image/png" },
    ],
    apple: [
      { url: "/logo (2).png", type: "image/png" },
    ],
    shortcut: "/logo (2).png",
  },
  openGraph: {
    title: "MailMar.cloud - Professional Cloud Email Marketing",
    description:
      "Create stunning email campaigns, automate workflows, and track results in real-time. Join 5,000+ businesses growing with MailMar.cloud.",
    url: "https://mailmar.cloud",
    siteName: "MailMar.cloud",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MailMar.cloud - Email Marketing Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MailMar.cloud - Professional Cloud Email Marketing",
    description:
      "Create stunning email campaigns, automate workflows, and track results in real-time.",
    images: ["/og-image.png"],
    creator: "@mailmarcloud",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo (2).png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo (2).png" />
        <link rel="canonical" href="https://mailmar.cloud" />
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        <ThemeProvider defaultTheme="light">
          <TooltipProvider>
            {children}
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
