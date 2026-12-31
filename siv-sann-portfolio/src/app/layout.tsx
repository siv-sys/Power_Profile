import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/noto-sans-khmer";
import "./globals.css";
import { profile } from "@/data/portfolio";

const title = `${profile.name}, ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title,
  description: profile.intro,
  openGraph: { title, description: profile.intro, type: "website" },
  twitter: { card: "summary_large_image", title, description: profile.intro },
};

export const viewport: Viewport = { themeColor: "#060913", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
