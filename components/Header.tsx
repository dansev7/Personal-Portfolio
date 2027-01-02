"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { site } from "@/lib/content";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["#work", "Work"],
  ["#expertise", "Expertise"],
  ["#experience", "Experience"],
  ["#about", "About"],
  ["#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Reading progress bar along the top edge.
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      el.style.setProperty(
        "--scroll",
        `${max > 0 ? (el.scrollTop / max) * 100 : 0}%`,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="scrollbar" aria-hidden="true" />
      <header className="nav">
        <a className="brand" href="#top" aria-label="Daniel Ayele, home">
          <span className="brand-mark">DA</span>
          <span>
            Daniel Ayele<span className="brand-sub">FULL-STACK ENGINEER</span>
          </span>
        </a>
        <nav
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Main"
        >
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-links-resume"
            href={site.resume}
            download
            onClick={() => setOpen(false)}
          >
            Download résumé
          </a>
        </nav>
        <div className="nav-actions">
          <span className="availability">
            <i /> Open to remote roles
          </span>
          <ThemeToggle />
          <a className="nav-resume" href={site.resume} download>
            <Download size={14} /> Résumé
          </a>
          <a className="nav-cta" href="#contact">
            Let&rsquo;s talk <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
