import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Database,
  GraduationCap,
  Layers,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";
import { education, journey } from "@/data/education";
import { featuredProject, publishedProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { services } from "@/data/services";
import { currentlyLearning, skillGroups } from "@/data/skills";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { TechTag } from "@/components/ui/tech-tag";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/motion/reveal";

const capabilities = [
  {
    title: "Responsive websites",
    description:
      "Clean pages and interfaces that adapt across desktop and mobile without losing readability.",
    icon: MonitorSmartphone,
  },
  {
    title: "Android app screens",
    description: "Mobile-first flows, forms, and screen structures for practical Android application ideas.",
    icon: Layers,
  },
  {
    title: "Database-backed systems",
    description: "CRUD-oriented systems with clear records, roles, and admin workflows.",
    icon: Database,
  },
];

export function IntroSection() {
  return (
    <section className="border-y border-border bg-surface py-12">
      <Container>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <p className="text-balance text-2xl font-semibold leading-snug text-primary sm:text-3xl">
              {profile.intro}
            </p>
            <p className="copy-measure text-base leading-8 text-secondary">
              The portfolio is organized around practical proof: a main system case study, the stack behind
              it, and the learning path that explains where Saroj is headed next.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function FeaturedProjectSection() {
  return (
    <section id="work" className="section-pad">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Featured project"
            title="A library system presented as a serious product story."
            description="The case study explains the problem, role-based workflows, data structure, responsive design direction, Android support concept, and future improvements without claiming unsupplied results."
          />
        </Reveal>
        <div className="mt-10">
          <Reveal delay={0.1}>
            <ProjectCard project={featuredProject} featured />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function AdditionalProjectsSection() {
  const additionalProjects = publishedProjects.filter((project) => project.slug !== featuredProject.slug);

  return (
    <section className="section-pad border-y border-border bg-surface">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Additional work"
            title="A project system ready for real additions."
            description="Draft and learning projects stay editable in the data layer, but only published work appears in the public portfolio."
          />
          <ButtonLink href="/projects" variant="primary" icon={ArrowRight}>
            All Projects
          </ButtonLink>
        </div>
        {additionalProjects.length > 0 ? (
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {additionalProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-border bg-background p-6 text-secondary">
            Additional project drafts are prepared privately. They will appear here only after real scope,
            screenshots, and links are ready.
          </div>
        )}
      </Container>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section-pad">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionHeader
              eyebrow="About"
              title="A developer building practical skill through useful systems."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-5 text-base leading-8 text-secondary sm:text-lg">
              <p>
                I&apos;m Saroj Mehta, an Android and web developer from Nepal currently studying Diploma in
                Information Technology. I enjoy turning ideas and real-world problems into practical digital
                products.
              </p>
              <p>
                My work focuses on responsive interfaces, Laravel-based backend systems, database-driven
                applications, mobile experiences, and clean user flows.
              </p>
              <p>
                My major project is a complete Library Management System with web and mobile portals for
                administrators, staff members, and students. Building it has helped me strengthen my knowledge
                of system design, authentication, APIs, databases, responsive UI development, deployment, and
                software testing.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="section-pad border-y border-border bg-surface">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Skills"
            title="Technology grouped by the kind of work it supports."
            description="The stack is intentionally practical: web interfaces, Android screens, database concepts, and everyday tooling."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.06}>
              <article className="h-full rounded-2xl border border-border bg-background p-6 shadow-soft transition hover:border-accent/45">
                <h3 className="text-xl font-semibold text-primary">{group.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{group.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <TechTag key={skill}>{skill}</TechTag>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function JourneySection() {
  return (
    <section id="journey" className="section-pad">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Journey"
            title="A focused development path from interface basics to system thinking."
          />
        </Reveal>
        <div className="mt-10 grid gap-4">
          {journey.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className="grid gap-4 rounded-2xl border border-border bg-surface p-5 sm:grid-cols-[8rem_1fr] sm:items-start">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">{item.label}</p>
                <div>
                  <h3 className="text-xl font-semibold text-primary">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-secondary">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function EducationSection() {
  return (
    <section className="section-pad border-y border-border bg-surface">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionHeader eyebrow="Education" title="Diploma in Information Technology." />
          </Reveal>
          <div className="grid gap-5">
            {education.map((item) => (
              <Reveal key={item.title}>
                <article className="rounded-xl border border-border bg-background p-6 shadow-soft">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-soft text-accent">
                      <GraduationCap aria-hidden="true" size={22} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-primary">{item.title}</h3>
                      <p className="mt-2 text-sm text-secondary">
                        {item.institution} · {item.location} · {item.period}
                      </p>
                      <p className="mt-4 text-base leading-7 text-secondary">{item.description}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <section className="section-pad">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Capabilities"
            title="Useful work Saroj can support with honest scope."
            description="These capabilities describe the kind of implementation support Saroj can provide without positioning him as an agency."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="h-full rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-soft text-accent">
                    <Icon aria-hidden="true" size={24} />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-primary">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-secondary">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {services.map((service) => (
            <TechTag key={service}>{service}</TechTag>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CurrentLearningSection() {
  return (
    <section className="section-pad border-y border-border bg-surface">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionHeader eyebrow="Current learning" title="The next layer of technical growth." />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {currentlyLearning.map((item, index) => (
              <Reveal key={item} delay={index * 0.06}>
                <div className="flex gap-3 rounded-xl border border-border bg-background p-5">
                  <Sparkles className="mt-1 shrink-0 text-accent" aria-hidden="true" size={18} />
                  <p className="text-sm font-medium leading-6 text-primary">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ContactCTASection() {
  return (
    <section className="section-pad">
      <Container>
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Contact</p>
                <h2 className="mt-4 text-balance text-3xl font-semibold text-primary sm:text-5xl">
                  Have an internship, project, or collaboration in mind?
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-secondary">
                  Send a focused message with the opportunity type, timeline, and what needs to be built.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <ButtonLink href="/contact" variant="primary" icon={ArrowRight}>
                  Start Contact
                </ButtonLink>
                <ButtonLink href="/projects" icon={BookOpen}>
                  Review Projects
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function TechnicalNote() {
  return (
    <section className="pb-12">
      <Container>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <Code2 aria-hidden="true" size={16} />
          <span>
            Built as a fast, accessible Next.js portfolio with restrained motion and honest content.
          </span>
          <Link
            href="/projects/library-management-system"
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            Read the main case study
          </Link>
        </div>
      </Container>
    </section>
  );
}
