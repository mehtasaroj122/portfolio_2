import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { AssetImage } from "@/components/ui/asset-image";
import { Badge } from "@/components/ui/badge";
import { TechTag } from "@/components/ui/tech-tag";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const href = `/projects/${project.slug}`;

  return (
    <article className="group grid overflow-hidden rounded-xl border border-border bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/50 lg:grid-cols-2">
      <AssetImage
        src={project.image}
        alt={`${project.title} preview`}
        title={project.title}
        className={featured ? "min-h-80 rounded-none lg:min-h-full" : "min-h-64 rounded-none"}
        imageClassName="transition duration-700 group-hover:scale-105"
      />
      <div className="flex flex-col justify-between gap-8 p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{project.eyebrow}</Badge>
            <span className="rounded-full bg-soft px-3 py-1 text-xs font-medium text-secondary">
              {project.label}
            </span>
            <span className="rounded-full bg-soft px-3 py-1 text-xs font-medium text-secondary">
              {project.status}
            </span>
          </div>
          <h3 className="mt-5 text-2xl font-semibold text-primary sm:text-3xl">{project.title}</h3>
          <p className="mt-4 text-base leading-8 text-secondary">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
          </div>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          View case study
          <ArrowRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </article>
  );
}
