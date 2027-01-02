import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { withTransition } from "@/lib/view-transition";
import { cn } from "@/lib/utils";
import { useProjectStrip } from "./use-project-strip";
import { useSite } from "./site-provider";
import type { Copy } from "@/lib/data";

type Project = Copy["projects"][number];

const isLive = (status: string) => status === "En línea" || status === "Live";
const isWip = (status: string) => status === "En desarrollo" || status === "In Development";
const liveUrl = (project: Project) => ("live" in project ? project.live : undefined);
const thumb = (project: Project) =>
  project.image.replace("/projects/", "/projects/thumbs/").replace(".png", ".webp");
// Una sola línea para el pie de la tira: la primera oración de la descripción.
const summary = (project: Project) => project.desc.split(/(?<=\.)\s/)[0];
const isDemo = (project: Project) => "demo" in project;
const repoUrl = (project: Project) => ("repo" in project ? project.repo : undefined);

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

function Shot({ project }: { project: Project }) {
  return (
    <a
      href={liveUrl(project) ?? repoUrl(project)}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      className="block bg-elevated"
    >
      <img
        src={project.image}
        alt={project.title}
        width={1920}
        height={1055}
        decoding="async"
        // La miniatura ya cargada se ve mientras llega la imagen grande.
        style={{ backgroundImage: `url("${thumb(project)}")`, viewTransitionName: "project-shot" }}
        className="aspect-[1920/1055] w-full bg-cover object-cover object-top"
      />
    </a>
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
          {repoUrl(project) && (
            <a href={repoUrl(project)} target="_blank" rel="noopener noreferrer" className="link">
              {t.cta.repo}
            </a>
          )}
        </div>
      </div>
    </>
  );
}

const groups = ["propios", "demos"] as const;
type Group = (typeof groups)[number];
// Las demos son menos: cada miniatura es más ancha para que la tira llene la pantalla.
const strip = { propios: { part: 0.18, boost: 1.2 }, demos: { part: 0.226, boost: 0.8 } };

export function Projects() {
  const { t } = useSite();
  const [group, setGroup] = useState<Group>("propios");
  const [open, setOpen] = useState<number | null>(null);
  const list: Project[] = t.projects.filter((project) => isDemo(project) === (group === "demos"));
  const { stageRef, trackRef, active, ready, focusItem } = useProjectStrip(list.length, strip[group]);
  const current = list[active] ?? list[0];

  // La miniatura tocada viaja hasta ser la imagen grande, y vuelve a su lugar al cerrar.
  const shotOf = (i: number) => trackRef.current?.children[i]?.querySelector("img");
  const openProject = (i: number) => {
    const img = shotOf(i);
    if (img) img.style.viewTransitionName = "project-shot";
    withTransition("project", () => {
      if (img) img.style.viewTransitionName = "";
      setOpen(i);
    });
  };
  const closeProject = () => {
    if (open === null) return;
    const img = shotOf(open);
    withTransition(
      "project",
      () => {
        setOpen(null);
        if (img) img.style.viewTransitionName = "project-shot";
      },
      () => {
        if (img) img.style.viewTransitionName = "";
      },
    );
  };
  const opened = open === null ? null : list[open];

  return (
    <section
      id="proyectos"
      ref={stageRef}
      className="relative -scroll-mt-4 ml-[calc(50%-50vw)] w-screen border-t border-line lg:flex lg:h-[calc(100svh-4rem)] lg:max-h-[960px] lg:min-h-[560px] lg:flex-col"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-14 sm:px-8 lg:pt-10">
        <h2 className="sr-only">{t.sections.proyectos}</h2>
        <GroupTabs group={group} setGroup={setGroup} />
      </div>

      {/* Escritorio: tira horizontal que sigue al mouse. Celular: columna que sigue al scroll. */}
      <ul
        key={group}
        ref={trackRef}
        id="proyectos-tira"
        aria-label={t.sections[group]}
        data-group={group}
        className={cn(
          "strip-in relative my-10 transition-opacity duration-300 lg:my-0 lg:min-h-0 lg:flex-1",
          ready ? "opacity-100" : "opacity-0",
        )}
      >
        {list.map((project, i) => (
          <li key={project.image} className="absolute top-0 left-0 origin-top-left">
            <button
              type="button"
              aria-label={project.title}
              aria-haspopup="dialog"
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) focusItem(i);
              }}
              onClick={() => openProject(i)}
              className="block w-full bg-elevated"
            >
              <img
                src={thumb(project)}
                alt=""
                width={1200}
                height={659}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="block aspect-[1920/1055] w-full object-cover object-top"
              />
            </button>
          </li>
        ))}
      </ul>

      <div className="pointer-events-none sticky bottom-0 bg-bg lg:static">
        <div key={`${group}-${active}`} className="caption-in mx-auto min-h-[7.5rem] w-full max-w-[1120px] px-5 pt-3 pb-5 sm:px-8 lg:pb-8">
          <p className="text-[17px] leading-6 font-medium">{current.title}</p>
          <p className="line-clamp-3 max-w-[56ch] text-[17px] leading-6 text-muted">{summary(current)}</p>
        </div>
      </div>

      <ProjectDialog project={opened} onClose={closeProject} />
    </section>
  );
}

// El título elige qué tira se ve: proyectos propios o demos de locales.
function GroupTabs({ group, setGroup }: { group: Group; setGroup: (group: Group) => void }) {
  const { t } = useSite();
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next = { ArrowLeft: "propios", Home: "propios", ArrowRight: "demos", End: "demos" }[e.key] as Group | undefined;
    if (!next) return;
    e.preventDefault();
    setGroup(next);
    e.currentTarget.querySelector<HTMLElement>(`[data-tab="${next}"]`)?.focus();
  };
  return (
    <div role="tablist" aria-label={t.sections.proyectos} onKeyDown={onKeyDown} className="-my-2 flex flex-wrap gap-x-10">
      {groups.map((id) => (
        <button
          key={id}
          type="button"
          role="tab"
          data-tab={id}
          aria-selected={group === id}
          aria-controls="proyectos-tira"
          tabIndex={group === id ? 0 : -1}
          onClick={() => setGroup(id)}
          className={cn(
            "min-h-11 py-2 text-left font-serif text-[clamp(1.9rem,3.6vw,2.6rem)] leading-none tracking-[-0.02em] transition-colors duration-300",
            group === id ? "text-fg" : "text-muted hover:text-fg",
          )}
        >
          {t.sections[id]}
        </button>
      ))}
    </div>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null | undefined; onClose: () => void }) {
  const { t } = useSite();
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!project) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [project]);

  return (
    <dialog
      ref={ref}
      aria-label={project?.title}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="project-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-[960px] overflow-y-auto overscroll-contain bg-bg text-fg"
    >
      {project && (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-bg px-5 py-3 sm:px-8">
            <h3 className="font-serif text-[1.6rem] leading-tight tracking-[-0.02em]">{project.title}</h3>
            <button
              type="button"
              onClick={onClose}
              className="-mr-2 min-h-11 shrink-0 px-2 text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              {t.cta.close}
            </button>
          </div>
          <Shot project={project} />
          <div className="px-5 pt-5 pb-8 sm:px-8">
            <div className="flex items-center justify-between gap-4 text-sm text-muted">
              <span>{project.kicker}</span>
              <Status project={project} />
            </div>
            <Details project={project} />
          </div>
        </div>
      )}
    </dialog>
  );
}
