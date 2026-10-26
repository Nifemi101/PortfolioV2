import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { projects } from "@/app/data/projects";
import ProjectDetails from "./project-details";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return {};

  return {
    title: `${project.title} | Dev Nifemi`,
    description: project.description,
  };
}

function ProjectSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="mt-8 h-[clamp(2.5rem,7vw,6rem)] w-2/3 rounded-2xl bg-neutral-100" />
      <div className="mt-10 aspect-[1362/604] w-full rounded-[2rem] bg-neutral-100 md:mt-14" />
    </div>
  );
}

export default function ProjectPage({ params }: Props) {
  return (
    <main className="w-full bg-white px-6 pt-32 pb-16 md:px-12 md:pt-44 md:pb-24">
      <div className="mx-auto max-w-360">
        <Link
          href="/projects"
          className="text-xs font-medium uppercase tracking-wider transition-opacity hover:opacity-50 md:text-sm"
        >
          Back to Projects
        </Link>

        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}