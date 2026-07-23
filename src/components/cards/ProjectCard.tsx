import type { Project } from "@/lib/knowledge-repository";
import { Pill } from "../ui/Pill";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <Pill tone={project.status === "Ongoing" ? "forest" : "neutral"}>
          {project.status}
        </Pill>
        <span className="text-xs font-medium text-slate">{project.period}</span>
      </div>
      <h3 className="mt-4 font-serif text-xl font-semibold text-navy">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{project.summary}</p>
      <div className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
        <p className="text-slate">
          <span className="font-medium text-ink">Theme:</span> {project.theme}
        </p>
        <p className="text-slate">
          <span className="font-medium text-ink">Partner:</span> {project.partner}
        </p>
      </div>
    </article>
  );
}
