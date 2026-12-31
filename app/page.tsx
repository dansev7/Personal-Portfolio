import Image from "next/image";
import Link from "next/link";
import {
  education,
  experience,
  otherWork,
  projects,
  services,
  site,
  skills,
} from "@/lib/content";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Full-Stack Engineer",
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [site.links.github, site.links.linkedin],
};

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="heading text-3xl sm:text-4xl">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p lang="am" className="fidel text-teal text-6xl sm:text-8xl">
              {site.nameFidel}
            </p>
            <h1 className="display mt-8 text-4xl sm:text-6xl">{site.headline}</h1>
            <p className="measure mt-7 text-lg text-slate sm:text-xl">{site.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#work" className="btn">
                See the work
              </Link>
              <a href={`mailto:${site.email}`} className="btn btn-quiet">
                Email Daniel
              </a>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <Image
              src="/daniel-ayele.jpg"
              alt="Portrait of Daniel Ayele"
              width={1193}
              height={1600}
              priority
              sizes="(min-width: 1024px) 360px, 60vw"
              className="aspect-[4/5] w-full max-w-xs border-b-8 border-saffron object-cover object-top"
            />
            <dl className="mt-6 max-w-xs text-[0.95rem]">
              <div className="row py-2.5">
                <dt className="text-slate">Now</dt>
                <dd className="font-medium">Full-Stack Engineer, Commercial Bank of Ethiopia</dd>
              </div>
              <div className="row py-2.5">
                <dt className="text-slate">Based in</dt>
                <dd className="font-medium">{site.location}</dd>
              </div>
              <div className="row py-2.5">
                <dt className="text-slate">Degree</dt>
                <dd className="font-medium">
                  {education.degree}, {education.school}, {education.year}
                </dd>
              </div>
              <div className="row py-2.5">
                <dt className="text-slate">Open to</dt>
                <dd className="font-medium">Remote roles and freelance contracts</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section aria-labelledby="work" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionTitle id="work">Selected work</SectionTitle>
        <p className="measure mt-3 text-slate">
          Four systems, each with what you can check for yourself: a live site, public
          code, or a written case study where the code is private.
        </p>
        <ul className="row-strong mt-8">
          {projects.map((p) => (
            <li key={p.slug} className="row first:border-t-0">
              <Link
                href={`/work/${p.slug}`}
                className="work-row grid gap-x-8 gap-y-3 py-7 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <h3 className="work-name heading text-2xl sm:text-[1.7rem]">{p.name}</h3>
                  <p className="mt-1 text-slate">{p.kind}</p>
                </div>
                <p className="lg:col-span-5">{p.oneLine}</p>
                <div className="text-[0.95rem] lg:col-span-3">
                  <p className="font-semibold text-teal">{p.proof.join(", ")}</p>
                  <p className="narrow mt-1 text-slate">{p.stack.join(", ")}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="heading mt-14 text-xl">Also built</h3>
        <ul className="mt-4">
          {otherWork.map((w) => (
            <li key={w.name} className="row grid gap-x-8 gap-y-1 py-4 lg:grid-cols-12">
              <p className="font-semibold lg:col-span-4">{w.name}</p>
              <p className="lg:col-span-6">{w.what}</p>
              <p className="text-slate lg:col-span-2 lg:text-right">{w.when}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="approach" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 bg-ink px-6 py-10 text-sheet sm:px-10 lg:grid-cols-12">
          <h2 id="approach" className="heading text-3xl lg:col-span-4">
            How I work
          </h2>
          <div className="space-y-4 lg:col-span-8">
            <p>
              I start from the people who will use the system and the records they have to
              keep, then design the data model before any screen. The server owns every rule
              about money and permissions, and the apps only show it.
            </p>
            <p>
              On large systems I work with an AI coding agent. I write the specification,
              direct the work, and merge what passes review and tests. Each case study says
              how that project was built, and the commit history shows it.
            </p>
            <p>
              I write down what is unfinished. A known-issues list is part of every project
              I hand over.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="experience" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionTitle id="experience">Experience</SectionTitle>
        <ol className="row-strong mt-8">
          {experience.map((job) => (
            <li key={job.org} className="row grid gap-x-8 gap-y-2 py-7 first:border-t-0 lg:grid-cols-12">
              <p className="text-slate lg:col-span-3">{job.period}</p>
              <div className="lg:col-span-9">
                <h3 className="heading text-xl">{job.title}</h3>
                <p className="mt-0.5 font-medium">
                  {job.org}, {job.place}
                </p>
                <ul className="measure mt-3 list-disc space-y-1.5 pl-5">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          <li className="row grid gap-x-8 gap-y-2 py-7 lg:grid-cols-12">
            <p className="text-slate lg:col-span-3">{education.year}</p>
            <div className="lg:col-span-9">
              <h3 className="heading text-xl">{education.degree}</h3>
              <p className="mt-0.5 font-medium">{education.school}</p>
            </div>
          </li>
        </ol>
      </section>

      <section aria-labelledby="skills" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionTitle id="skills">Skills, and where to see them</SectionTitle>
        <p className="mt-8 hidden gap-x-8 pb-3 text-[0.95rem] text-slate lg:grid lg:grid-cols-12" aria-hidden="true">
          <span className="lg:col-span-2">Area</span>
          <span className="lg:col-span-6">What I use</span>
          <span className="lg:col-span-4">Seen in</span>
        </p>
        <dl className="row-strong mt-8 lg:mt-0">
          {skills.map((s) => (
            <div key={s.area} className="row grid gap-x-8 gap-y-1 py-4 first:border-t-0 lg:grid-cols-12">
              <dt className="font-semibold lg:col-span-2">{s.area}</dt>
              <dd className="lg:col-span-6">{s.items}</dd>
              <dd className="text-slate lg:col-span-4">
                <span className="lg:hidden">Seen in </span>
                {s.seenIn}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="services" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <SectionTitle id="services">What you can hire me for</SectionTitle>
        <ul className="row-strong mt-8 grid sm:grid-cols-2">
          {services.map((s, i) => (
            <li
              key={s.name}
              className={`row py-6 sm:pr-10 ${i < 2 ? "sm:border-t-0" : ""} ${i === 0 ? "border-t-0" : ""}`}
            >
              <h3 className="heading text-xl">{s.name}</h3>
              <p className="measure mt-2 text-slate">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contact" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="border-l-8 border-saffron pl-6 sm:pl-10">
          <h2 id="contact" className="display text-4xl sm:text-5xl">
            Tell me what you need built.
          </h2>
          <p className="measure mt-5 text-lg text-slate">
            Email is the fastest way to reach me. Say what the system has to do and who will
            use it, and I will reply with questions or a plan.
          </p>
          <p className="mt-7">
            <a href={`mailto:${site.email}`} className="heading link break-all text-xl sm:text-3xl">
              {site.email}
            </a>
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-medium">
            <li>
              <a className="link" href={site.links.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a className="link" href={site.links.github}>GitHub</a>
            </li>
            <li>
              <a className="link" href={site.links.telegram}>Telegram</a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
