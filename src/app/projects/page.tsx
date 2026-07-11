import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { publishedProjects } from "@/data/projects";
import { createMetadata } from "@/data/seo";

export const metadata: Metadata = createMetadata({
  title: "Projects — Saroj Mehta",
  description: "Selected Android and web development projects by Saroj Kumar Mehta.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <section className="section-pad">
      <Container>
        <SectionHeader
          eyebrow="Projects"
          title="Selected work and project directions."
          description="A focused project index with honest status labels, available details, and fallback states for links or visuals that still need to be supplied."
        />
        <div className="mt-10 grid gap-6">
          {publishedProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={project.slug === "library-management-system"}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
