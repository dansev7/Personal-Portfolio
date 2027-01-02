"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { projects, type Project } from "@/lib/content";
import {
  LanguageDemo,
  LeitnerDemo,
  PatientJourney,
  SixApps,
  StockMovements,
} from "./Demos";

const tabNames = ["Problem", "What I built", "Engineering", "Proof"] as const;
type Tab = (typeof tabNames)[number];

function Visual({ p }: { p: Project }) {
  return (
    <div className="project-visual">
      {p.image && (
        <Image
          src={p.image.src}
          alt={`${p.name} screenshot`}
          width={p.image.width}
          height={p.image.height}
          sizes="(min-width: 900px) 520px, 100vw"
        />
      )}
      {p.visual === "clinical" && <PatientJourney />}
      {p.visual === "clinic" && <LanguageDemo />}
      {p.visual === "delivery" && <SixApps />}
      {p.visual === "learning" && <LeitnerDemo />}
      {p.visual === "stock" && <StockMovements />}
    </div>
  );
}

function Details({ p }: { p: Project }) {
  const [tab, setTab] = useState<Tab>("Problem");
  return (
    <div className="project-details">
      <div className="detail-top">
        <span className="detail-stack">{p.stack}</span>
        {p.link && (
          <a
            className="text-link"
            href={p.link}
            target="_blank"
            rel="noreferrer"
          >
            {p.linkLabel} <ExternalLink size={14} />
          </a>
        )}
      </div>
      <p className="detail-role">
        <b>My role</b> {p.role}
      </p>
      <div className="tabs" role="tablist" aria-label={`${p.name} case study`}>
        {tabNames.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="tab-content" role="tabpanel">
        {tab === "Problem" && p.problem.map((x) => <p key={x}>{x}</p>)}
        {tab === "What I built" && p.built.map((x) => <p key={x}>{x}</p>)}
        {tab === "Engineering" && (
          <div className="engineering-list">
            {p.engineering.map(([choice, why]) => (
              <div key={choice}>
                <ShieldCheck size={17} />
                <span>
                  <b>{choice}</b>
                  <small>{why}</small>
                </span>
              </div>
            ))}
          </div>
        )}
        {tab === "Proof" && (
          <>
            <ul className="proof-list">
              {p.proof.map((x) => (
                <li key={x}>
                  <Check size={15} />
                  {x}
                </li>
              ))}
            </ul>
            {p.builtWith && (
              <p className="built-with">
                <Sparkles size={15} />
                {p.builtWith}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function Work() {
  const [featured, ...rest] = projects;
  const [active, setActive] = useState<string>("");
  return (
    <>
      <article className="featured" id={featured.id}>
        <header className="featured-head">
          <div>
            <span className="featured-label">Featured case study</span>
            <h3>{featured.name}</h3>
            <p className="featured-type">{featured.type}</p>
          </div>
          <div>
            <p className="featured-desc">{featured.desc}</p>
            <span className="project-stack">
              {featured.tags.map((t) => (
                <i key={t}>{t}</i>
              ))}
            </span>
          </div>
        </header>
        <div className="featured-body">
          <div>
            <Visual p={featured} />
            {featured.highlights && (
              <dl className="highlights">
                {featured.highlights.map(([n, label]) => (
                  <div key={label}>
                    <dt>{n}</dt>
                    <dd>{label}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <Details p={featured} />
        </div>
      </article>
      <div className="project-list">
        {rest.map((p) => {
          const open = active === p.id;
          return (
            <article
              className={open ? "project expanded" : "project"}
              key={p.id}
              id={p.id}
            >
              <button
                className="project-head"
                onClick={() => setActive(open ? "" : p.id)}
                aria-expanded={open}
                aria-controls={`body-${p.id}`}
              >
                <span className="project-num">{p.num}</span>
                <span className="project-title">
                  <b>{p.name}</b>
                  <small>{p.type}</small>
                </span>
                <span className="project-desc">{p.desc}</span>
                <span className="project-stack">
                  {p.tags.map((t) => (
                    <i key={t}>{t}</i>
                  ))}
                </span>
                <span className="project-toggle">
                  {open ? <X size={19} /> : <ArrowUpRight size={20} />}
                </span>
              </button>
              {open && (
                <div className="project-body" id={`body-${p.id}`}>
                  <Visual p={p} />
                  <Details key={p.id} p={p} />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
