import NextLink from "next/link";
import Wordmark from "@/components/brand/Wordmark";

/** Rendered outside the OSDO chrome, so it carries its own way home. */
export default function NotFound() {
  return (
    <main className="grid-12 min-h-[100svh] content-center gap-y-8">
      <NextLink href="/" aria-label="OSDO, home" className="col-span-full w-[120px] text-charcoal">
        <Wordmark label={null} />
      </NextLink>
      <p className="num t-note col-span-full">404</p>
      <h1 className="t-xxl col-span-6 md:col-span-9">This page isn&apos;t on the drawings.</h1>
      <NextLink href="/" className="btn-line col-span-full justify-self-start">
        <span>Back to the home page</span>
      </NextLink>
    </main>
  );
}
