import { useState } from "react";
import { cn } from "@/lib/utils";
import { Section } from "./section";
import { useSite } from "./site-provider";
import type { Copy } from "@/lib/data";

type Project = Copy["projects"][number];

const isLive = (status: string) => status === "En línea" || status === "Live";
const isWip = (status: string) => status === "En desarrollo" || status === "In Development";
const liveUrl = (project: Project) => ("live" in project ? project.live : undefined);

function Status({ project }: { project: Project }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden="true" className={cn(
          "size-1.5 rounded-full",
          isLive(project.status) ? "bg-live" : isWip(project.status) ? "bg-wip" : "bg-subtle",
        )} />
      {project.status}
    </span>
  );
}

type Slide = { src: string; label: string };

const gallery = (project: Project): readonly Slide[] =>
  "gallery" in project ? project.gallery : [{ src: project.image, label: project.title }];

function Shot({ project, eager }: { project: Project; eager?: boolean }) {
  const slides = gallery(project);
  const [index, setIndex] = useState(0);
  const slide = slides[Math.min(index, slides.length - 1)];

  return (
    <div>
      <a
        href={liveUrl(project) ?? project.repo}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        className="relative block overflow-hidden rounded-xl border border-line bg-elevated"
      >
        {slides.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={slides.length > 1 ? `${project.title}: ${s.label}` : project.title}
            width={1920}
            height={1055}
            loading={eager && i === 0 ? "eager" : "lazy"}
            aria-hidden={s !== slide}
            className={cn(
              "aspect-[1920/1055] w-full object-cover object-top transition-opacity duration-300",
              i === 0 ? "relative" : "absolute inset-0",
              s === slide ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </a>
      {slides.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={project.title}>
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-pressed={s === slide}
              onClick={() => setIndex(i)}
              onMouseEnter={() => setIndex(i)}
              className={cn(
                "rounded-full border px-3 py-1 text-[13px] transition-colors",
                s === slide
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-muted hover:border-subtle hover:text-fg",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Details({ project }: { project: Project }) {
  const { t } = useSite();
  return (
    <>
      <p className="mt-6 max-w-[62ch] text-[15.5px] leading-7">{project.desc}</p>
      <ul className="mt-4 space-y-1.5 text-[15px] leading-6 text-muted">
        {project.points.map((point) => (
          <li key={point} className="grid grid-cols-[14px_1fr]">
            <span aria-hidden="true" className="mt-3 h-px w-2 bg-subtle" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
        <p className="text-sm text-subtle">{project.tags.join(", ")}</p>
        <div className="flex items-center gap-5 text-sm font-medium">
          {liveUrl(project) && (
            <a href={liveUrl(project)} target="_blank" rel="noopener noreferrer" className="link">
              {t.cta.live}
            </a>
          )}
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link">
            {t.cta.repo}
          </a>
        </div>
      </div>
    </>
  );
}

export function Projects() {
  const { t } = useSite();
  const [active, setActive] = useState(0);
  const current = t.projects[Math.min(active, t.projects.length - 1)];

  return (
    <Section id="proyectos" title={t.sections.proyectos}>
      {/* Escritorio: índice + vista previa fija */}
      <div className="hidden gap-12 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <ul className="border-t border-line" role="tablist" aria-orientation="vertical">
          {t.projects.map((project, i) => {
            const selected = i === active;
            return (
              <li key={project.title} className="border-b border-line">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="project-panel"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex w-full items-baseline justify-between gap-4 py-5 text-left"
                >
                  <span
                    className={cn(
                      "relative font-serif text-[2rem] leading-tight tracking-[-0.02em] transition-[color,transform] duration-200",
                      selected ? "translate-x-4 text-fg" : "text-muted group-hover:text-fg",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-1/2 -left-4 h-[2px] w-2.5 -translate-y-1/2 bg-accent transition-opacity duration-200",
                        selected ? "opacity-100" : "opacity-0",
                      )}
                    />
                    {project.title}
                  </span>
                  <span className="shrink-0 text-sm text-muted">
                    {project.kicker}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div id="project-panel" role="tabpanel" className="sticky top-24 self-start">
          <div key={current.title} className="panel-in">
            <Shot project={current} eager />
            <div className="mt-5 flex items-center justify-between gap-4 text-sm text-muted">
              <span>{current.kicker}</span>
              <Status project={current} />
            </div>
            <Details project={current} />
          </div>
        </div>
      </div>

      {/* Celular y tablet: lista completa */}
      <ul className="grid gap-14 lg:hidden">
        {t.projects.map((project, i) => (
          <li key={project.title}>
            <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
              <h3 className="font-serif text-[1.9rem] leading-tight tracking-[-0.02em]">{project.title}</h3>
              <span className="text-sm text-muted">
                <Status project={project} />
              </span>
            </div>
            <p className="mt-1 mb-5 text-sm text-muted">{project.kicker}</p>
            <Shot project={project} eager={i === 0} />
            <Details project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
