import Image from "next/image";
import { SectionIntro } from "@/components/UI/SectionIntro";
import type { ServicePage } from "@/data/services";

/** "Recent work": project photos. Renders nothing until there are photos. */
export function RecentWorkSection({ projects }: { projects: ServicePage["projects"] }) {
  if (projects.items.length === 0) return null;

  return (
    <section aria-labelledby="work-h">
      <div className="container-site flex flex-col gap-12 py-section">
        <SectionIntro
          eyebrow="Recent work"
          title="See the finish for yourself."
          titleId="work-h"
          aside={projects.intro}
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-5">
          {projects.items.map((project) => (
            <figure key={project.src} className="m-0 flex flex-col gap-3.5">
              <Image
                src={project.src}
                alt={project.alt}
                width={project.width}
                height={project.height}
                className="block aspect-[4/3] h-auto w-full rounded-2xl object-cover"
              />
              <figcaption className="flex justify-between gap-3 text-sm leading-[1.4] text-muted">
                <span className="font-medium text-ink">{project.jobType}</span>
                {project.town ? <span>{project.town}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
