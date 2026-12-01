import { cn } from "@/lib/utils";
import { Section } from "./section";
import { useSite } from "./site-provider";

const isLive = (status: string) => status === "En línea" || status === "Live";

export function Projects() {
  const { t } = useSite();

  return (
    <Section id="proyectos" title={t.sections.proyectos}>
      <ul>
        {t.projects.map((project, i) => (
          <li key={project.title} className={cn("pb-14 sm:pb-20", i > 0 && "border-t border-line pt-10 sm:pt-12")}>
            <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
              <div>
                <h3 className="text-[clamp(1.6rem,3vw,2.15rem)] font-semibold leading-tight tracking-[-0.03em]">
                  {project.title}
                </h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                  <span>{project.kicker}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className={cn("size-1.5 rounded-full", isLive(project.status) ? "bg-live" : "bg-wip")}
                    />
                    {project.status}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-5 pt-1 text-sm font-medium">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="link">
                    {t.cta.live}
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link">
                    {t.cta.repo}
                  </a>
                )}
              </div>
            </div>

            {project.image && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                className="mt-6 block overflow-hidden rounded-[10px] border border-line bg-elevated"
              >
                <img
                  src={project.image}
                  alt={`${project.title}`}
                  width={1920}
                  height={1055}
                  loading={i < 2 ? "eager" : "lazy"}
                  className="aspect-[1920/1055] w-full object-cover object-top"
                />
              </a>
            )}

            <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_200px] lg:gap-10">
              <div>
                <p className="max-w-[64ch] text-[15.5px] leading-7">{project.desc}</p>
                <ul className="mt-4 max-w-[64ch] space-y-1.5 text-[15px] leading-6 text-muted">
                  {project.points.map((point) => (
                    <li key={point} className="grid grid-cols-[14px_1fr]">
                      <span aria-hidden="true" className="mt-3 h-px w-2 bg-subtle" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm leading-6 text-subtle">{project.tags.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
