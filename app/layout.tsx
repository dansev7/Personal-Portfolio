import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/content";

const title = "Daniel Ayele, full-stack engineer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, siteName: site.name, title, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#090b12" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body data-mode="hiring">{children}</body>
    </html>
  );
}
