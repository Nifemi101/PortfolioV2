import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/app/data/projects";

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <>
      <h1 className="mt-8 text-[clamp(2.5rem,7vw,6rem)] font-black uppercase leading-none tracking-tight">
        {project.title}
      </h1>

      <div className="relative mt-10 aspect-[1362/604] w-full overflow-hidden rounded-[2rem] bg-neutral-100 md:mt-14">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          priority
          sizes="(min-width: 1500px) 1400px, 92vw"
          className="object-cover"
        />
      </div>

      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[2fr_1fr] md:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-foreground/70 md:text-lg">
          {project.longDescription.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <aside className="space-y-8">
          {project.stack.length > 0 && (
            <div>
              <h2 className="text-xs font-medium uppercase tracking-wider text-foreground/60">
                Tech stack
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-neutral-100 px-4 py-1.5 text-xs font-medium md:text-sm"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border-2 border-foreground bg-foreground px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-background transition-colors hover:bg-transparent hover:text-foreground md:text-sm"
                >
                  Live site
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border-2 border-foreground px-6 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors hover:bg-foreground hover:text-background md:text-sm"
                >
                  GitHub
                </a>
              )}
            </div>
          )}
        </aside>
      </div>

      {project.gallery.length > 0 && (
        <section className="mt-16 md:mt-24" aria-label="More screenshots">
          <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
            {project.gallery.map((src, i) => (
              <li
                key={src}
                className="relative aspect-[1362/604] overflow-hidden rounded-[2rem] bg-neutral-100"
              >
                <Image
                  src={src}
                  alt={`${project.title} screenshot ${i + 2}`}
                  fill
                  sizes="(min-width: 1500px) 700px, (min-width: 768px) 46vw, 92vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}