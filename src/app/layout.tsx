import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import SiteShell from "@/components/layout/SiteShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fitted",
  description: "One-page Harvard-style tailored resume generated from your CV.",
  icons: {
    icon: [
      { url: "/fitted-logo.png?v=2", type: "image/png" },
    ],
    shortcut: "/fitted-logo.png?v=2",
    apple: "/fitted-logo.png?v=2",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className={`${inter.className} font-medium antialiased`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
