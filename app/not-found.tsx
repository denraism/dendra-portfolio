import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="shell flex min-h-[100svh] flex-col justify-center gap-8 py-32">
      <p className="running-head">Error 404</p>
      <h1 className="display-xl max-w-[12ch]">This page doesn’t exist.</h1>
      <p className="max-w-[40ch] text-fog">The link may be old or mistyped. The home page is a good place to start again.</p>
      <Link href="/" className="glass inline-flex h-12 w-fit items-center rounded-full px-6 text-[0.95rem] font-medium">
        Back to the home page
      </Link>
    </main>
  );
}
