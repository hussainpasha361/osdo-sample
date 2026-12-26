"use client";

/** Shown in place of a page that failed to run, with a way to load it afresh. */
export default function ErrorPage() {
  return (
    <main className="grid min-h-[100svh] place-content-center gap-6 px-6 text-center">
      <h1 className="t-xl">Something went wrong</h1>
      <p className="t-body">This page did not load properly.</p>
      <button type="button" className="btn-line justify-self-center" onClick={() => window.location.reload()}>
        <span>Load it again</span>
      </button>
    </main>
  );
}
