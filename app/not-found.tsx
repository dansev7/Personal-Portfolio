import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container" style={{ padding: "160px 0" }}>
      <h1 style={{ font: "600 48px var(--display)", letterSpacing: "-.05em", margin: 0 }}>This page does not exist.</h1>
      <p style={{ color: "var(--muted)", margin: "16px 0 28px" }}>The address may be mistyped, or the page has moved.</p>
      <Link className="button primary" href="/">
        Go to the home page
      </Link>
    </main>
  );
}
