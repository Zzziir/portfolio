import Link from "next/link";
import { getListedProjects } from "@/lib/projects-data";
import { projectHref, type Project } from "@/lib/projects";
import { Reveal } from "@/components/reveal";
import { KineticText } from "@/components/magicui/kinetic-text";
import { ProjectCard } from "@/components/site/project-card";
import { ArrowUpRight } from "@/components/icons";
import { NAV_FORWARD } from "@/components/page-transition";

export async function Work() {
  const listed = await getListedProjects();
  const featured = listed.filter((p) => p.placement === "featured");
  const secondary = listed.filter((p) => p.placement === "more");

  return (
    <section id="work" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <KineticText
            as="h2"
            text={"Featured\nWork"}
            className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl"
          />
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* Secondary builds are a text index, not more image cards, so the
            featured case studies stay the only thing that pops. */}
        {secondary.length > 0 && (
          <div className="mt-24">
            <Reveal>
              <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                More builds
              </h3>
            </Reveal>
            <Reveal delay={0.05}>
              <ul className="mt-6 border-t border-white/10">
                {secondary.map((project) => (
                  <li key={project.slug}>
                    <BuildRow project={project} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}

function BuildRow({ project }: { project: Project }) {
  return (
    <Link
      href={projectHref(project.slug)}
      transitionTypes={NAV_FORWARD}
      className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-white/10 py-5 transition-colors duration-200 hover:bg-white/[0.02] sm:grid-cols-[1fr_auto_auto]"
    >
      <span className="text-lg font-semibold tracking-tight text-pretty sm:text-xl">
        {project.result}
      </span>
      <span className="row-start-2 text-sm text-muted-foreground sm:row-start-1 sm:col-start-2">
        {project.context}
      </span>
      <span className="col-start-2 row-start-1 flex items-center gap-3 font-mono text-xs text-muted-foreground sm:col-start-3">
        {project.year}
        <ArrowUpRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
      </span>
    </Link>
  );
}
