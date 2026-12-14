import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BASE_PATH } from "@/lib/basePath";

// The clean public URL of the tool (no trailing slash, no ?flight= query), so every variant canonicalizes to it.
const SITE_URL = `${(process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://apilayer.com").replace(/\/$/, "")}${BASE_PATH || "/devtools/aerostack"}`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AeroStack — Live Flight Tracker",
  description: "Track flights in real time on a live map: position, altitude, speed, route and status for flights worldwide. A free flight tracker powered by aviationstack.",
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
