import type { Metadata } from "next";
import { PROJECTS } from "@/lib/research";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Ongoing Projects",
  description: "ADRI's ongoing and completed research projects across Bihar and beyond.",
};

export default function ProjectsPage() {
  const ongoing = PROJECTS.filter((p) => p.status === "Ongoing");
  const completed = PROJECTS.filter((p) => p.status === "Completed");

  return (
    <>
      <PageHero
        eyebrow="Research"
        title="Projects"
        lede="ADRI's research programmes — active projects in the field and completed studies that continue to inform policy."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Research", href: "/research" },
          { label: "Projects" },
        ]}
      />
      <Container className="py-section">
        <h2 className="text-heading">Ongoing</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ongoing.map((project, i) => (
            <Reveal key={project.id} delay={i * 60}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {completed.length > 0 ? (
          <>
            <h2 className="mt-16 text-heading">Completed</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {completed.map((project, i) => (
                <Reveal key={project.id} delay={i * 60}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </>
        ) : null}
      </Container>
    </>
  );
}
