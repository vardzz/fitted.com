import type { Metadata, Viewport } from "next";
import SiteShell from "@/components/layout/SiteShell";
import JsonLd from "@/components/seo/JsonLd";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: {
    default: "Fitted — Your CV, cut to fit the role.",
    template: "%s | Fitted",
  },
  description: "One-page Harvard-style tailored resume generated from your CV. No fluff, no fiction. 100% ATS-compliant.",
  metadataBase: new URL("https://fitted-v1.vercel.app"),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "resume builder",
    "Harvard resume format",
    "one-page resume",
    "ATS resume checker",
    "tailored CV",
    "job application",
    "deterministic resume",
    "resume optimizer",
  ],
  authors: [{ name: "Jericho Varde", url: "https://www.vardz.dev" }],
  creator: "Jericho Varde",
  publisher: "Fitted",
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
  icons: {
    icon: [
      { url: "/fitted-logo.png?v=2", type: "image/png" },
    ],
    shortcut: "/fitted-logo.png?v=2",
    apple: "/fitted-logo.png?v=2",
  },
  openGraph: {
    title: "Fitted — Your CV, cut to fit the role.",
    description: "One-page Harvard-style tailored resume generated from your CV. No fluff, no fiction.",
    type: "website",
    url: "https://fitted-v1.vercel.app",
    siteName: "Fitted",
    images: [
      {
        url: "/fitted-logo.png",
        width: 512,
        height: 512,
        alt: "Fitted Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fitted — Your CV, cut to fit the role.",
    description: "One-page Harvard-style tailored resume generated from your CV. No fluff, no fiction.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <JsonLd />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-medium antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
