import { getListedProjects } from "@/lib/projects-data";
import { Reveal } from "@/components/reveal";
import { KineticText } from "@/components/magicui/kinetic-text";
import { ProjectCard } from "@/components/site/project-card";

/** How many other projects a detail page suggests: a next step, not a menu. */
const SUGGESTED = 2;

/** The next projects to read, featured first, shown at the bottom of a detail page. */
export async function MoreProjects({ currentSlug }: { currentSlug: string }) {
  const others = (await getListedProjects())
    .filter((p) => p.slug !== currentSlug)
    .slice(0, SUGGESTED);
  if (others.length === 0) return null;

  return (
    <section className="border-t border-white/10 px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <KineticText
            as="h2"
            text="More Projects"
            className="text-5xl font-black tracking-tight sm:text-6xl"
          />
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {others.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
