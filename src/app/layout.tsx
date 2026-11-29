import type { Metadata, Viewport } from "next";
import SiteShell from "@/components/layout/SiteShell";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Fitted — Your CV, cut to fit the role.",
  description: "One-page Harvard-style tailored resume generated from your CV. No fluff, no fiction.",
  metadataBase: new URL("https://fitted-v1.vercel.app"),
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
