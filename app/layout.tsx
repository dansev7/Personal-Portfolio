import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, full-stack engineer in Addis Ababa`,
    template: `%s | ${site.name}`,
  },
  description: site.intro,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name}, full-stack engineer in Addis Ababa`,
    description: site.headline,
  },
  twitter: { card: "summary_large_image" },
};

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sheet"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-40 border-b border-rule bg-chalk/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-8">
            <Link href="/" className="heading text-lg">
              {site.name}
            </Link>
            <nav aria-label="Main">
              <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem] font-medium">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-teal">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="row-strong mt-24">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 py-8 text-[0.95rem] text-slate sm:px-8">
            <p>
              {site.name}, {site.location}
            </p>
            <ul className="flex flex-wrap gap-x-5">
              <li>
                <a className="link" href={`mailto:${site.email}`}>
                  Email
                </a>
              </li>
              <li>
                <a className="link" href={site.links.github}>
                  GitHub
                </a>
              </li>
              <li>
                <a className="link" href={site.links.linkedin}>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
