import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { AssetImage } from "@/components/ui/asset-image";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { TechTag } from "@/components/ui/tech-tag";
import { getProjectBySlug, publishedProjects, type Project } from "@/data/projects";
import { createMetadata, siteUrl } from "@/data/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return createMetadata({
      title: "Project Not Found — Saroj Mehta",
      description: "The requested project is not available.",
      path: `/projects/${slug}`,
    });
  }

  return createMetadata({
    title: `${project.title} Case Study — Saroj Mehta`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: project.image ?? "/projects/library-management-system.png",
  });
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="rounded-xl border border-border bg-surface p-6 shadow-soft">
      <h2 className="text-xl font-semibold text-primary">{title}</h2>
      <ul className="mt-4 grid gap-3 text-sm leading-7 text-secondary">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectNavigation({ project }: { project: Project }) {
  const currentIndex = publishedProjects.findIndex((item) => item.slug === project.slug);
  const previous = currentIndex > 0 ? publishedProjects[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < publishedProjects.length - 1
      ? publishedProjects[currentIndex + 1]
      : null;

  return (
    <nav aria-label="Project navigation" className="grid gap-4 sm:grid-cols-2">
      {previous ? (
        <Link
          href={`/projects/${previous.slug}`}
          className="rounded-xl border border-border bg-surface p-5 transition hover:border-accent/50"
        >
          <span className="text-sm text-muted">Previous project</span>
          <span className="mt-2 block font-semibold text-primary">{previous.title}</span>
        </Link>
      ) : (
        <div className="rounded-xl border border-border bg-surface p-5 text-sm text-muted">
          No previous published project.
        </div>
      )}
      {next ? (
        <Link
          href={`/projects/${next.slug}`}
          className="rounded-xl border border-border bg-surface p-5 text-right transition hover:border-accent/50"
        >
          <span className="text-sm text-muted">Next project</span>
          <span className="mt-2 block font-semibold text-primary">{next.title}</span>
        </Link>
      ) : (
        <div className="rounded-xl border border-border bg-surface p-5 text-right text-sm text-muted">
          No next published project.
        </div>
      )}
    </nav>
  );
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${siteUrl}/projects/${project.slug}`,
    creator: {
      "@type": "Person",
      name: "Saroj Kumar Mehta",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <article>
        <section className="section-pad">
          <Container>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-secondary transition hover:text-primary"
            >
              <ArrowLeft aria-hidden="true" size={17} />
              Back to projects
            </Link>
            <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <div className="flex flex-wrap gap-3">
                  <Badge>{project.eyebrow}</Badge>
                  <span className="rounded-full bg-soft px-3 py-1 text-xs font-medium text-secondary">
                    {project.label}
                  </span>
                  <span className="rounded-full bg-soft px-3 py-1 text-xs font-medium text-secondary">
                    {project.status}
                  </span>
                </div>
                <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-primary sm:text-6xl">
                  {project.title}
                </h1>
                <p className="mt-6 text-lg leading-8 text-secondary">{project.summary}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink
                    href={project.demoUrl}
                    variant="primary"
                    icon={ExternalLink}
                    unavailableLabel="Live demo unavailable"
                  >
                    Live demo
                  </ButtonLink>
                  <ButtonLink href={project.sourceUrl} icon={Code2} unavailableLabel="Source code URL needed">
                    Source code
                  </ButtonLink>
                </div>
              </div>
              <AssetImage
                src={project.image}
                alt={`${project.title} project screenshot`}
                title={project.title}
                priority
                className="aspect-[4/3] min-h-80"
              />
            </div>
          </Container>
        </section>

        <section className="section-pad border-y border-border bg-surface">
          <Container>
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="rounded-xl border border-border bg-background p-6">
                <h2 className="text-xl font-semibold text-primary">Overview</h2>
                <p className="mt-4 text-base leading-8 text-secondary">{project.summary}</p>
              </div>
              <div className="rounded-xl border border-border bg-background p-6">
                <h2 className="text-xl font-semibold text-primary">Problem statement</h2>
                <p className="mt-4 text-base leading-8 text-secondary">{project.problem}</p>
              </div>
              <div className="rounded-xl border border-border bg-background p-6">
                <h2 className="text-xl font-semibold text-primary">Solution</h2>
                <p className="mt-4 text-base leading-8 text-secondary">{project.solution}</p>
              </div>
            </div>
          </Container>
        </section>

        <section className="section-pad">
          <Container>
            <SectionHeader
              eyebrow="System details"
              title="Role-based workflows and technical structure."
              description="The sections below explain the project honestly: what it is designed to support, how roles are separated, and which improvements are still future work."
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <DetailBlock title="Target users" items={project.audience} />
              <DetailBlock title="Admin capabilities" items={project.adminCapabilities} />
              <DetailBlock title="Staff capabilities" items={project.staffCapabilities} />
              <DetailBlock title="Student capabilities" items={project.studentCapabilities} />
              <DetailBlock title="Mobile application" items={project.mobileSupport} />
              <DetailBlock title="Authentication and authorization" items={project.authentication} />
              <DetailBlock title="Core workflows" items={project.workflows} />
              <DetailBlock title="Database overview" items={project.databaseConcepts} />
              <DetailBlock title="My contribution" items={project.contribution} />
              <DetailBlock title="Technology stack" items={project.technologies} />
            </div>
          </Container>
        </section>

        <section className="section-pad border-y border-border bg-surface">
          <Container>
            <SectionHeader eyebrow="Problem solving" title="Challenges and solutions." />
            <div className="mt-10 grid gap-5">
              {project.challenges.map((item) => (
                <div
                  key={item.challenge}
                  className="grid gap-5 rounded-xl border border-border bg-background p-6 lg:grid-cols-2"
                >
                  <div>
                    <h2 className="text-lg font-semibold text-primary">Challenge</h2>
                    <p className="mt-3 text-sm leading-7 text-secondary">{item.challenge}</p>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-primary">Solution</h2>
                    <p className="mt-3 text-sm leading-7 text-secondary">{item.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-pad">
          <Container>
            <SectionHeader eyebrow="Screenshots" title="Project gallery." />
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {project.screenshots.map((screenshot) => (
                <figure key={screenshot.title} className="rounded-xl border border-border bg-surface p-4">
                  <AssetImage
                    src={screenshot.image}
                    alt={screenshot.description}
                    title={screenshot.title}
                    className="aspect-[4/3] min-h-56"
                  />
                  <figcaption className="mt-4">
                    <p className="font-semibold text-primary">{screenshot.title}</p>
                    <p className="mt-2 text-sm leading-6 text-secondary">{screenshot.description}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-pad border-y border-border bg-surface">
          <Container>
            <div className="grid gap-5 lg:grid-cols-2">
              <DetailBlock title="Lessons learned" items={project.lessonsLearned} />
              <DetailBlock title="Future improvements" items={project.futureImprovements} />
            </div>
          </Container>
        </section>

        <section className="section-pad">
          <Container>
            <ProjectNavigation project={project} />
            <div className="mt-8">
              <ButtonLink href="/projects" variant="primary" icon={ArrowRight}>
                Back to project index
              </ButtonLink>
            </div>
          </Container>
        </section>
      </article>
    </>
  );
}
