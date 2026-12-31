import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Mail,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import CopyEmail from "@/components/CopyEmail";
import Header from "@/components/Header";
import LayerExplorer from "@/components/LayerExplorer";
import ModeSwitch from "@/components/ModeSwitch";
import Work from "@/components/Work";
import { experiences, method, services, site } from "@/lib/content";

const serviceIcons = [Code2, ShieldCheck, Database, Smartphone];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Full-Stack Engineer",
  url: site.url,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Gondar" },
  sameAs: [site.links.github, site.links.linkedin],
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-line" /> {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header />
      <main id="top">
        <section className="hero">
          <div className="hero-grid" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <ModeSwitch />
              <div className="eyebrow">
                <span className="eyebrow-line" /> FULL-STACK ENGINEER
                <span className="eyebrow-location">
                  <MapPin size={13} /> ADDIS ABABA, ETHIOPIA
                </span>
              </div>
              <h1 className="only-hiring">
                I ship whole systems,
                <br />
                from <span className="gradient-text">schema to screen.</span>
              </h1>
              <h1 className="only-client">
                I build the software
                <br />
                your <span className="gradient-text">business runs on.</span>
              </h1>
              <p className="hero-lede only-hiring">
                React, ASP.NET Core, Node.js and PostgreSQL. I build internet
                banking at Commercial Bank of Ethiopia, and I am the sole
                developer of a hospital information system with 2,782 automated
                backend tests.
              </p>
              <p className="hero-lede only-client">
                Booking and payment sites, stock and sales systems, admin
                dashboards and mobile apps. I have delivered for a medical
                center, a paint business and an event decorator, from the
                database to the screen your staff use.
              </p>
              <div className="hero-buttons">
                <a className="button primary" href="#work">
                  <span className="only-hiring">See the evidence</span>
                  <span className="only-client">See what I have delivered</span>
                  <ArrowUpRight size={17} />
                </a>
                <a className="button secondary" href="#contact">
                  <span className="only-hiring">Get in touch</span>
                  <span className="only-client">Tell me what you need</span>
                  <ArrowRight size={16} />
                </a>
              </div>
              <div className="hero-meta">
                <div className="avatar-wrap">
                  <Image
                    src="/daniel-ayele.jpg"
                    alt="Daniel Ayele"
                    width={84}
                    height={84}
                    priority
                  />
                </div>
                <div>
                  <strong>Daniel Ayele</strong>
                  <span>Full-stack engineer · Addis Ababa (UTC+3)</span>
                </div>
                <div className="hero-divider" />
                <span className="meta-note">Open to remote roles.</span>
              </div>
            </div>
            <LayerExplorer />
          </div>
          <div className="hero-bottom container">
            <span>
              SCROLL TO EXPLORE <span className="scroll-arrow">↓</span>
            </span>
            <span className="hero-bottom-right">
              SELECTED WORK · 2023 TO PRESENT
            </span>
          </div>
        </section>

        <section className="stats container" aria-label="Verified numbers">
          <div className="stat">
            <strong>2,782</strong>
            <span>
              Automated backend tests
              <br />
              in the hospital system
            </span>
          </div>
          <div className="stat">
            <strong>
              500K<span>+</span>
            </strong>
            <span>
              Customers on the internet
              <br />
              banking system I co-developed
            </span>
          </div>
          <div className="stat">
            <strong>03</strong>
            <span>
              Languages on a live
              <br />
              clinic website
            </span>
          </div>
          <div className="stat">
            <strong>06</strong>
            <span>
              Apps connected to
              <br />
              one delivery API
            </span>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="container">
            <div className="section-heading">
              <div>
                <Eyebrow>SELECTED WORK / 01 TO 04</Eyebrow>
                <h2>
                  Built with purpose.
                  <br />
                  <span className="muted-heading">Backed by evidence.</span>
                </h2>
              </div>
              <p>
                Four systems, each with something you can check: a live site,
                public code, or a written case study where the code belongs to
                the client.
              </p>
            </div>
            <Work />
            <div className="work-foot">
              <span>ALSO BUILT</span>
              <span>JOTUN PAINT STOCK SYSTEM · FEVEVENTDECOR · LIFEOS</span>
            </div>
          </div>
        </section>

        <section className="section approach-section" id="approach">
          <div className="container approach-grid">
            <div>
              <Eyebrow>HOW I WORK / 02</Eyebrow>
              <h2>
                AI is part of
                <br />
                the process.
                <br />
                <span className="muted-heading">
                  Engineering is
                  <br />
                  still the job.
                </span>
              </h2>
              <p className="approach-intro">
                I use coding agents to move faster on large systems. The system
                design, the technical judgment and the accountability stay with
                me.
              </p>
            </div>
            <div className="method-list">
              {method.map(([n, t, d]) => (
                <div className="method" key={n}>
                  <span>{n}</span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </div>
              ))}
              <div className="method-note">
                <Sparkles size={16} /> The Dr. Admikew site was written entirely
                by hand. EthioHIMS and Go Delivery were built with Claude as a
                coding agent, and their commit histories show it.
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section only-client" id="services">
          <div className="container">
            <Eyebrow>WHAT I CAN BUILD / 03</Eyebrow>
            <div className="services-heading">
              <h2>
                From business problem
                <br />
                to <span className="muted-heading">working product.</span>
              </h2>
              <p>
                End-to-end delivery for teams that need software they can depend
                on.
              </p>
            </div>
            <div className="service-grid">
              {services.map(([t, d], i) => {
                const Icon = serviceIcons[i];
                return (
                  <div className="service" key={t}>
                    <span className="service-icon">
                      <Icon size={21} />
                    </span>
                    <span className="service-number">0{i + 1}</span>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="container">
            <div className="section-heading">
              <div>
                <Eyebrow>CAREER</Eyebrow>
                <h2>
                  Experience that
                  <br />
                  <span className="muted-heading">ships software.</span>
                </h2>
              </div>
              <p>Roles where engineering meets real operational needs.</p>
            </div>
            <div className="timeline">
              {experiences.map((e, i) => (
                <article className="experience" key={e.company}>
                  <div className="experience-date">{e.date}</div>
                  <div className="timeline-dot" />
                  <div className="experience-main">
                    <div className="experience-title">
                      <div>
                        <h3>{e.role}</h3>
                        <b>{e.company}</b>
                      </div>
                      <span>0{i + 1}</span>
                    </div>
                    <ul>
                      {e.items.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <div className="education">
              <span>EDUCATION</span>
              <div>
                <b>B.Sc. in Computer Science</b>
                <small>University of Gondar · 2024</small>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" />
          <div className="container contact-inner">
            <div>
              <Eyebrow>NEXT STEP</Eyebrow>
              <h2 className="only-hiring">
                Hiring a full-stack
                <br />
                <span className="gradient-text">engineer?</span>
              </h2>
              <h2 className="only-client">
                Have a system
                <br />
                that needs <span className="gradient-text">building?</span>
              </h2>
              <p className="only-hiring">
                I am open to remote full-stack roles. Email is the fastest way
                to reach me, and I can walk you through any of the systems
                above.
              </p>
              <p className="only-client">
                Tell me what the system needs to do and who will use it. I will
                reply with questions or a plan.
              </p>
              <div className="contact-actions">
                <a className="button primary" href={`mailto:${site.email}`}>
                  <Mail size={17} /> {site.email}
                </a>
                <CopyEmail email={site.email} />
              </div>
              <div className="socials">
                <a href={site.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <ArrowUpRight size={13} />
                </a>
                <a href={site.links.github} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight size={13} />
                </a>
                <a href={site.links.telegram} target="_blank" rel="noreferrer">
                  Telegram <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
            <aside className="contact-card" aria-label="Contact details">
              <div className="contact-who">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/daniel-ayele.jpg"
                  alt=""
                  width={60}
                  height={60}
                  loading="lazy"
                />
                <div>
                  <b>{site.name}</b>
                  <span>
                    <i className="status-dot" /> Full-stack engineer
                  </span>
                </div>
              </div>
              <dl className="contact-facts">
                <div>
                  <dt>Based in</dt>
                  <dd>Addis Ababa, Ethiopia</dd>
                </div>
                <div>
                  <dt>Time zone</dt>
                  <dd>East Africa Time, UTC+3</dd>
                </div>
                <div>
                  <dt>Open to</dt>
                  <dd className="only-hiring">Remote full-stack roles</dd>
                  <dd className="only-client">
                    Web applications, clinic and hospital software, payment
                    integration and mobile apps
                  </dd>
                </div>
                <div>
                  <dt>Works with</dt>
                  <dd>
                    React, Next.js, ASP.NET Core, Node.js, PostgreSQL, Flutter
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <a className="brand" href="#top">
            <span className="brand-mark">DA</span>
            <span>
              Daniel Ayele<span className="brand-sub">FULL-STACK ENGINEER</span>
            </span>
          </a>
          <span>Daniel Ayele · Addis Ababa, Ethiopia</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
