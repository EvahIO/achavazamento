import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "vazamento",
    "caça vazamento",
    "encanador foz do iguaçu",
    "desentupimento",
    "infiltração",
    "reparo hidráulico",
    "geofone",
    "Foz do Iguaçu",
  ],
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a72c0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
