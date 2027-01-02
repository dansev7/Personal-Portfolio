import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/content";

const title = "Daniel Ayele, full-stack software engineer in Addis Ababa";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, siteName: site.name, title, description: site.description },
  twitter: { card: "summary_large_image", title, description: site.description },
  authors: [{ name: site.name, url: site.url }],
};

export const viewport: Viewport = { themeColor: "#090b12" };

// Runs before first paint so a visitor who chose the light theme never sees a dark flash.
const themeScript = `document.documentElement.classList.add("js");try{if(localStorage.getItem("portfolio-theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body data-mode="hiring">{children}</body>
    </html>
  );
}
