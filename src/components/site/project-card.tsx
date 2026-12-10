import { projectHref, type Project } from "@/lib/projects";
import { ProjectMedia } from "@/components/site/project-media";
import { StackTags } from "@/components/site/stack-tags";
import { NAV_FORWARD } from "@/components/page-transition";
import { MorphLink, MorphMedia } from "@/components/morph-media";

/** A project card that links to its detail page. Shared by Work + MoreProjects. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <MorphLink
      slug={project.slug}
      href={projectHref(project.slug)}
      transitionTypes={NAV_FORWARD}
      className="group block transition-transform duration-500 hover:-translate-y-1"
    >
      <MorphMedia
        slug={project.slug}
        className="overflow-hidden rounded-2xl ring-1 ring-white/10"
      >
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          {project.card ? (
            <ProjectMedia
              project={project}
              src={project.card.src}
              aspect="aspect-[16/9]"
              variant={project.card.fit}
              bg={project.card.bg}
            />
          ) : (
            <ProjectMedia
              project={project}
              src={project.image}
              src2={project.platform === "mobile" ? project.image2 : undefined}
              aspect="aspect-[16/9]"
            />
          )}
        </div>
      </MorphMedia>

      <div className="mt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight">
            {project.result}
          </h3>
          <span className="mt-1 shrink-0 font-mono text-xs text-muted-foreground">
            {project.year}
          </span>
        </div>

        <p className="mt-1.5 text-sm text-muted-foreground">{project.context}</p>

        {/* Rule 05 - lead with the decision */}
        <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground/80">
          {project.decision}
        </p>

        <StackTags tags={project.tags} className="mt-4" />
      </div>
    </MorphLink>
  );
}
