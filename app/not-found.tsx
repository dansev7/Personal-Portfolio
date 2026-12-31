import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h1 className="display text-5xl">This page does not exist.</h1>
      <p className="mt-5 text-lg text-slate">The address may be mistyped, or the page has moved.</p>
      <p className="mt-8">
        <Link href="/" className="btn">
          Go to the home page
        </Link>
      </p>
    </section>
  );
}
