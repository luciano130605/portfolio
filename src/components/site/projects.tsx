import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Section } from "./section";
import { useSite } from "./site-provider";
import type { Copy } from "@/lib/data";

type Project = Copy["projects"][number];

const isLive = (status: string) => status === "En línea" || status === "Live";
const isWip = (status: string) => status === "En desarrollo" || status === "In Development";
const liveUrl = (project: Project) => ("live" in project ? project.live : undefined);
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

function Shot({ project, eager }: { project: Project; eager?: boolean }) {
  return (
    <a
      href={liveUrl(project) ?? repoUrl(project)}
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
        draggable={false}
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
  const viewport = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const last = projects.length - 1;

  // Pasa de a un proyecto por gesto. La posición va en % del ancho, así al girar el celular
  // queda centrado igual. El alto acompaña al proyecto que se ve.
  const place = (dx = 0, animate = true) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = animate ? "transform 420ms cubic-bezier(0.22, 0.8, 0.2, 1)" : "none";
    track.style.transform = `translate3d(calc(${-indexRef.current * 100}% + ${dx}px), 0, 0)`;
  };

  const fitHeight = () => {
    const vp = viewport.current;
    const item = trackRef.current?.children[indexRef.current] as HTMLElement | undefined;
    if (vp && item) vp.style.height = `${item.offsetHeight}px`;
  };

  const goTo = (i: number) => {
    const next = Math.max(0, Math.min(last, i));
    indexRef.current = next;
    setIndex(next);
    place(0, true);
    fitHeight();
  };

  useEffect(() => {
    const vp = viewport.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    place(0, false);
    fitHeight();
    const ro = new ResizeObserver(() => fitHeight());
    Array.from(track.children).forEach((c) => ro.observe(c));

    let startX = 0;
    let startY = 0;
    let startT = 0;
    let dx = 0;
    let mode: "idle" | "pending" | "drag" | "scroll" = "idle";
    let frame = 0;
    let moved = false;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      startX = e.clientX;
      startY = e.clientY;
      startT = performance.now();
      dx = 0;
      moved = false;
      mode = "pending";
    };
    const onMove = (e: PointerEvent) => {
      if (mode === "idle" || mode === "scroll") return;
      const mx = e.clientX - startX;
      const my = e.clientY - startY;
      if (mode === "pending") {
        if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
        if (Math.abs(my) > Math.abs(mx)) {
          mode = "scroll";
          return;
        }
        mode = "drag";
        moved = true;
        vp.setPointerCapture(e.pointerId);
      }
      const atEdge = (indexRef.current === 0 && mx > 0) || (indexRef.current === last && mx < 0);
      dx = atEdge ? mx / 3 : mx;
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          place(dx, false);
        });
    };
    const onUp = () => {
      if (mode === "drag") {
        const w = vp.clientWidth || 1;
        const speed = Math.abs(dx) / Math.max(1, performance.now() - startT);
        let next = indexRef.current;
        if (Math.abs(dx) > w * 0.18 || (speed > 0.35 && Math.abs(dx) > 20)) next += dx < 0 ? 1 : -1;
        cancelAnimationFrame(frame);
        frame = 0;
        goTo(next);
      }
      mode = "idle";
    };
    // Si fue un arrastre, que no abra el link de la imagen.
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };

    // Que el navegador no arrastre el link o la imagen en lugar de pasar de proyecto.
    const onDragStart = (e: DragEvent) => e.preventDefault();

    vp.addEventListener("pointerdown", onDown);
    vp.addEventListener("dragstart", onDragStart);
    vp.addEventListener("pointermove", onMove);
    vp.addEventListener("pointerup", onUp);
    vp.addEventListener("pointercancel", onUp);
    vp.addEventListener("click", onClick, true);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      vp.removeEventListener("pointerdown", onDown);
      vp.removeEventListener("dragstart", onDragStart);
      vp.removeEventListener("pointermove", onMove);
      vp.removeEventListener("pointerup", onUp);
      vp.removeEventListener("pointercancel", onUp);
      vp.removeEventListener("click", onClick, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [last]);

  return (
    <div className="lg:hidden">
      <div className="mb-5 flex items-center justify-between gap-4 text-sm text-muted">
        <span className="tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <span>{lang === "es" ? "Deslizá para ver más" : "Swipe to see more"}</span>
      </div>

      <div
        ref={viewport}
        className="-mx-5 touch-pan-y overflow-hidden transition-[height] duration-300 ease-out select-none sm:-mx-8"
      >
        <ul
          ref={trackRef}
          className="flex items-start will-change-transform"
          aria-label={lang === "es" ? "Proyectos" : "Projects"}
        >
          {projects.map((project, i) => (
            <li
              key={project.title}
              className="w-full shrink-0 px-5 sm:px-8"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${projects.length}`}
              aria-hidden={i !== index}
              inert={i !== index ? true : undefined}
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
      </div>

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
