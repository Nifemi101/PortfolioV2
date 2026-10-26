import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/app/data/projects";

export const metadata: Metadata = {
  title: "Projects | Dev Nifemi",
  description:
    "A selection of websites, platforms and tools built by Nifemi, a frontend engineer.",
};

export default function ProjectsPage() {
  return (
    <main className="w-full bg-white px-6 pt-32 pb-16 md:px-12 md:pt-44 md:pb-24">
      <div className="mx-auto max-w-360">
        <h1 className="text-[clamp(3rem,8vw,7rem)] font-black uppercase leading-none tracking-tight">
          Projects
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/60 md:text-lg">
          A selection of the websites, platforms and tools I have built.
        </p>

        <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
          {projects.map((project) => (
            <li
              key={project.slug}
              className="flex flex-col rounded-[2rem] bg-neutral-100 p-4"
            >
              <div className="relative aspect-[1362/604] w-full overflow-hidden rounded-2xl">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 1500px) 700px, (min-width: 768px) 46vw, 92vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col items-start gap-3 px-2 pt-5 pb-2">
                <h2 className="text-xl font-bold md:text-2xl">
                  {project.title}
                </h2>

                <p className="text-sm leading-relaxed text-foreground/70 md:text-base">
                  {project.description}
                </p>

                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-auto rounded-2xl border-2 border-foreground px-6 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors hover:bg-foreground hover:text-background md:text-sm"
                >
                  See more
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}