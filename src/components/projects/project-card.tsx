import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { AssetImage } from "@/components/ui/asset-image";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { TechTag } from "@/components/ui/tech-tag";
import { cx } from "@/lib/utils";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const href = `/projects/${project.slug}`;

  return (
    <article
      className={cx(
        "group grid overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/50",
        featured ? "lg:grid-cols-[1.08fr_0.92fr]" : "lg:grid-cols-2",
      )}
    >
      <div className="pointer-events-none relative bg-elevated p-3 sm:p-5">
        <AssetImage
          src={project.image}
          alt={`${project.title} preview`}
          title={project.title}
          className={featured ? "aspect-[16/10] min-h-72 rounded-xl lg:min-h-full" : "min-h-64 rounded-xl"}
          imageClassName="object-contain p-2 transition duration-700 group-hover:scale-[1.025]"
        />
        {featured ? (
          <div className="absolute left-6 top-6 rounded-full border border-border bg-background/85 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
            Main case study
          </div>
        ) : null}
      </div>
      <div className="relative z-10 flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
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
          <h3 className="mt-6 max-w-xl text-2xl font-semibold leading-tight text-primary sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-8 text-secondary">{project.summary}</p>

          {featured ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.features.slice(0, 4).map((feature) => (
                <div key={feature} className="flex gap-2 text-sm leading-6 text-secondary">
                  <CheckCircle2 className="mt-1 shrink-0 text-accent" aria-hidden="true" size={16} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-accent bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            View case study
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
          {featured ? (
            <>
              <ButtonLink
                href={project.demoUrl}
                icon={ExternalLink}
                unavailableLabel="Demo pending"
                className="min-h-11"
              >
                Live demo
              </ButtonLink>
              <ButtonLink
                href={project.sourceUrl}
                icon={Code2}
                unavailableLabel="Source pending"
                className="min-h-11"
              >
                Source code
              </ButtonLink>
            </>
          ) : null}
        </div>
      </div>
    </article>
  );
}
