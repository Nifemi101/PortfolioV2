import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Dev Nifemi",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[80svh] w-full items-center bg-white px-6 pt-32 pb-16 md:px-12">
      <div className="mx-auto w-full max-w-360">
        <p
          aria-hidden="true"
          className="text-[clamp(6rem,24vw,20rem)] font-black leading-none tracking-tight"
        >
          404
        </p>

        <h1 className="mt-6 text-2xl font-bold md:text-4xl">Page not found</h1>

        <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/60 md:text-lg">
          The page you are looking for does not exist or may have moved.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-2xl border-2 border-foreground bg-foreground px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-background transition-colors hover:bg-transparent hover:text-foreground md:text-sm"
          >
            Back home
          </Link>
          <Link
            href="/projects"
            className="rounded-2xl border-2 border-foreground px-6 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors hover:bg-foreground hover:text-background md:text-sm"
          >
            View projects
          </Link>
        </div>
      </div>
    </main>
  );
}