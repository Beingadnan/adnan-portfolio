import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Md Adnan Khan - Full-Stack & Backend Engineering",
  description:
    "Md Adnan Khan builds multi-tenant APIs, job queues, Kafka pipelines and live websites in Node.js, NestJS, PostgreSQL and Next.js.",
  openGraph: {
    title: "Md Adnan Khan - Full-Stack & Backend Engineering",
    description: "Multi-tenant APIs, job queues and live websites, built and shipped.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
        { }
        <link href="https://db.onlinewebfonts.com/c/d08bafd725a4cfc309efb5a88e0b63a5?family=basis33" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
