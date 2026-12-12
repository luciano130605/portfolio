import { useEffect, useRef, useState } from "react";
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

function Shot({ project, eager }: { project: Project; eager?: boolean }) {
  return (
    <a
      href={liveUrl(project) ?? project.repo}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      className="block overflow-hidden rounded-xl border border-line bg-elevated"
    >
      <img
        src={project.image}
        alt={project.title}
        width={1920}
        height={1055}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="aspect-[1920/1055] w-full object-cover object-top"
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

      {/* Celular y tablet: proyectos que se deslizan con el dedo */}
      <MobileCarousel projects={t.projects} />
    </Section>
  );
}

function MobileCarousel({ projects }: { projects: readonly Project[] }) {
  const { lang } = useSite();
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  // Todo lo que pasa mientras se desliza va directo al DOM en cada cuadro (requestAnimationFrame),
  // sin re-render de React: el alto de la lista se interpola entre el proyecto que sale y el que entra,
  // así lo de abajo acompaña el dedo en vez de saltar.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const w = el.clientWidth || 1;
      const pos = Math.max(0, Math.min(projects.length - 1, el.scrollLeft / w));
      const i = Math.floor(pos);
      const t = pos - i;
      const items = el.children;
      const a = (items[i] as HTMLElement | undefined)?.offsetHeight ?? 0;
      const b = (items[Math.min(i + 1, items.length - 1)] as HTMLElement | undefined)?.offsetHeight ?? a;
      el.style.height = `${Math.round(a + (b - a) * t)}px`;
      const near = Math.round(pos);
      if (near !== last) {
        last = near;
        setIndex(near);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", schedule, { passive: true });
    const ro = new ResizeObserver(schedule);
    Array.from(el.children).forEach((c) => ro.observe(c));
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
    };
  }, [projects.length]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="lg:hidden">
      <div className="mb-5 flex items-center justify-between gap-4 text-sm text-muted">
        <span className="tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <span>{lang === "es" ? "Deslizá para ver más" : "Swipe to see more"}</span>
      </div>

      <ul
        ref={track}
        className="-mx-5 flex snap-x snap-mandatory items-start overflow-x-auto overflow-y-hidden overscroll-x-contain [-webkit-overflow-scrolling:touch] [scrollbar-width:none] sm:-mx-8 [&::-webkit-scrollbar]:hidden"
        aria-label={lang === "es" ? "Proyectos" : "Projects"}
      >
        {projects.map((project, i) => (
          <li
            key={project.title}
            className="w-full shrink-0 snap-start snap-always px-5 [contain:layout_paint] sm:px-8"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${projects.length}`}
          >
            <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
              <h3 className="font-serif text-[1.9rem] leading-tight tracking-[-0.02em]">{project.title}</h3>
              <span className="shrink-0 text-sm text-muted">
                <Status project={project} />
              </span>
            </div>
            <p className="mt-1 mb-5 text-sm text-muted">{project.kicker}</p>
            {/* La imagen del proyecto vecino ya está cargada antes de llegar a él. */}
            <Shot project={project} eager={Math.abs(i - index) <= 1} />
            <Details project={project} />
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {projects.map((project, i) => (
          <button
            key={project.title}
            type="button"
            onClick={() => goTo(i)}
            aria-label={project.title}
            aria-current={i === index ? "true" : undefined}
            className={cn(
              "h-1.5 rounded-full transition-all duration-200",
              i === index ? "w-6 bg-fg" : "w-1.5 bg-line2",
            )}
          />
        ))}
      </div>
    </div>
  );
}
