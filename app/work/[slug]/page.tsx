import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name}: ${project.kind.toLowerCase()}`,
    description: project.oneLine,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name}, a case study by ${site.name}`,
      description: project.oneLine,
      images: project.image ? [project.image.src] : undefined,
    },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="row grid gap-x-8 gap-y-3 py-9 lg:grid-cols-12">
      <h2 className="heading text-2xl lg:col-span-3">{title}</h2>
      <div className="space-y-4 lg:col-span-9">{children}</div>
    </section>
  );
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-8 pt-10 sm:px-8 sm:pt-14">
      <p>
        <Link href="/#work" className="link font-medium">
          All work
        </Link>
      </p>
      <header className="mt-6">
        <p className="text-lg text-teal font-semibold">{p.kind}</p>
        <h1 className="display mt-2 text-5xl sm:text-7xl">{p.name}</h1>
        <p className="measure mt-6 text-xl text-slate">{p.oneLine}</p>
      </header>

      <dl className="row-strong mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Role", p.role],
          ["When", p.period],
          ["Status", p.status],
          ["Built with", p.stack.join(", ")],
        ].map(([k, v]) => (
          <div key={k} className="py-5">
            <dt className="text-[0.95rem] text-slate">{k}</dt>
            <dd className="mt-1 font-medium">{v}</dd>
          </div>
        ))}
      </dl>

      {p.links.length > 0 && (
        <p className="mb-10 flex flex-wrap gap-3">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} className="btn">
              {l.label}
            </a>
          ))}
        </p>
      )}

      {p.image && (
        <figure className="mb-10">
          <Image
            src={p.image.src}
            alt={p.image.alt}
            width={p.image.width}
            height={p.image.height}
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="h-auto w-full border border-rule"
          />
        </figure>
      )}

      <Block title="The problem">
        {p.problem.map((t) => (
          <p key={t} className="measure">{t}</p>
        ))}
      </Block>

      <Block title="What I built">
        {p.solution.map((t) => (
          <p key={t} className="measure">{t}</p>
        ))}
      </Block>

      <Block title="My part">
        {p.myRole.map((t) => (
          <p key={t} className="measure">{t}</p>
        ))}
        {p.howBuilt && <p className="measure border-l-4 border-saffron pl-4">{p.howBuilt}</p>}
      </Block>

      <Block title="Technical choices">
        <dl>
          {p.architecture.map((a, i) => (
            <div key={a.choice} className={`py-4 ${i > 0 ? "row" : "pt-0"}`}>
              <dt className="font-semibold">{a.choice}</dt>
              <dd className="measure mt-1 text-slate">{a.why}</dd>
            </div>
          ))}
        </dl>
      </Block>

      {p.extraImages?.map((img) => (
        <figure key={img.src} className="row py-9">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="h-auto w-full border border-rule"
          />
        </figure>
      ))}

      <Block title="Hard parts">
        {p.challenges.map((c) => (
          <div key={c.title}>
            <h3 className="font-semibold">{c.title}</h3>
            <p className="measure mt-1 text-slate">{c.body}</p>
          </div>
        ))}
      </Block>

      <Block title="Where it stands">
        <ul className="measure list-disc space-y-2 pl-5">
          {p.results.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Block>

      <nav aria-label="More work" className="row-strong flex flex-wrap items-baseline justify-between gap-4 py-8">
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(`About ${p.name}`)}`} className="btn btn-quiet">
          Ask me about this project
        </a>
        <p>
          Next:{" "}
          <Link href={`/work/${next.slug}`} className="link heading text-xl">
            {next.name}
          </Link>
        </p>
      </nav>
    </article>
  );
}
