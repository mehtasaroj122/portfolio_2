import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers3,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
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

const roleHighlights: Array<{ title: string; description: string; icon: LucideIcon }> = [
  {
    title: "Role separation",
    description: "Admins, staff, and students each receive workflows suited to their responsibilities.",
    icon: ShieldCheck,
  },
  {
    title: "System structure",
    description: "Book, user, role, and issue records are planned as connected system concepts.",
    icon: Layers3,
  },
  {
    title: "Mobile direction",
    description: "Student and staff workflows are considered for mobile-friendly or Android experiences.",
    icon: Smartphone,
  },
];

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

function DetailBlock({ title, items, index = 0 }: { title: string; items: string[]; index?: number }) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
      <div className="flex items-start gap-4">
        <span className="font-mono text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
        <h2 className="text-xl font-semibold text-primary">{title}</h2>
      </div>
      <ul className="mt-4 grid gap-3 text-sm leading-7 text-secondary">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <CheckCircle2 className="mt-1 shrink-0 text-accent" aria-hidden="true" size={16} />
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
          This is the first published case study.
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
          More published case studies will appear here.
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
        <section className="section-pad-tight">
          <Container>
            <Link
              href="/projects"
              className="animated-underline inline-flex items-center gap-2 text-sm font-semibold text-secondary transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <ArrowLeft aria-hidden="true" size={17} />
              Back to projects
            </Link>
            <div className="mt-8 grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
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
                <h1 className="mt-6 max-w-[10ch] text-balance text-4xl font-semibold leading-none tracking-tight text-primary sm:text-6xl">
                  {project.title}
                </h1>
                <p className="copy-measure mt-6 text-lg leading-8 text-secondary">{project.summary}</p>
                <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
                  {[
                    ["Type", project.label],
                    ["Role", "Planning, UI, database concepts"],
                    ["Focus", "Web and mobile portals"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-border bg-surface p-4">
                      <dt className="font-mono text-xs uppercase tracking-[0.1em] text-muted">{label}</dt>
                      <dd className="mt-2 font-semibold text-primary">{value}</dd>
                    </div>
                  ))}
                </dl>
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
                className="aspect-[16/10] min-h-80 bg-elevated"
                imageClassName="object-contain p-3"
              />
            </div>
          </Container>
        </section>

        <section className="section-pad-tight border-y border-border bg-surface">
          <Container>
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="rounded-2xl border border-border bg-background p-6">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">01 / Overview</p>
                <h2 className="mt-4 text-xl font-semibold text-primary">What it is</h2>
                <p className="mt-4 text-base leading-8 text-secondary">{project.summary}</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-6">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">02 / Problem</p>
                <h2 className="mt-4 text-xl font-semibold text-primary">Why it matters</h2>
                <p className="mt-4 text-base leading-8 text-secondary">{project.problem}</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-6">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">03 / Solution</p>
                <h2 className="mt-4 text-xl font-semibold text-primary">How it responds</h2>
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
              <DetailBlock title="Target users" items={project.audience} index={0} />
              <DetailBlock title="Admin capabilities" items={project.adminCapabilities} index={1} />
              <DetailBlock title="Staff capabilities" items={project.staffCapabilities} index={2} />
              <DetailBlock title="Student capabilities" items={project.studentCapabilities} index={3} />
              <DetailBlock title="Mobile application" items={project.mobileSupport} index={4} />
              <DetailBlock
                title="Authentication and authorization"
                items={project.authentication}
                index={5}
              />
              <DetailBlock title="Core workflows" items={project.workflows} index={6} />
              <DetailBlock title="Database overview" items={project.databaseConcepts} index={7} />
              <DetailBlock title="My contribution" items={project.contribution} index={8} />
              <DetailBlock title="Technology stack" items={project.technologies} index={9} />
            </div>
          </Container>
        </section>

        <section className="section-pad-tight border-y border-border bg-surface">
          <Container>
            <div className="grid gap-5 md:grid-cols-3">
              {roleHighlights.map(({ title, description, icon: Icon }) => (
                <div key={title} className="rounded-2xl border border-border bg-background p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-soft text-accent">
                    <Icon aria-hidden="true" size={21} />
                  </div>
                  <h2 className="mt-5 text-lg font-semibold text-primary">{title}</h2>
                  <p className="mt-3 text-sm leading-7 text-secondary">{description}</p>
                </div>
              ))}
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
                  className="grid gap-5 rounded-2xl border border-border bg-background p-6 lg:grid-cols-[0.85fr_1.15fr]"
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
                <figure
                  key={screenshot.title}
                  className="rounded-2xl border border-border bg-surface p-4 shadow-soft"
                >
                  <AssetImage
                    src={screenshot.image}
                    alt={screenshot.description}
                    title={screenshot.title}
                    className="aspect-[4/3] min-h-56 bg-elevated"
                    imageClassName="object-contain p-2"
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
