import { useCallback, useLayoutEffect, useRef, useState } from "react";

const RATIO = 1055 / 1920;
const GAP = 16;
const REACH = 1.6; // hasta cuántas miniaturas de distancia llega el agrandado

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

/**
 * Tira de proyectos. `pos` es el punto de la tira (en miniaturas) que queda bajo el mouse, o en el
 * centro de la pantalla en celular. Los tamaños salen de la distancia a `pos` y la tira se ancla
 * ahí, así la miniatura activa siempre queda debajo del puntero y no parpadea al crecer.
 * `part` es el ancho de cada miniatura en reposo (parte de la tira) y `boost` cuánto crece.
 */
export function useProjectStrip(count: number, { part = 0.18, boost: grown = 1.2 } = {}) {
  const stageRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const focusRef = useRef<(i: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  // Antes de pintar: al cambiar de grupo las miniaturas nuevas ya salen en su lugar.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    const items = Array.from(track.children) as HTMLElement[];
    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    // t: progreso 0..1 a lo largo de la tira. grow: 0 en reposo, 1 con el mouse encima.
    const target = { t: 0, grow: 0 };
    const now = { t: 0, grow: 0 };
    let base = 0;
    let boost = 0;
    let width = 0;
    let height = 0;
    let frame = 0;

    const draw = () => {
      const horizontal = wide.matches;
      const pos = now.t * count;
      const unit = horizontal ? base : base * RATIO;
      const sizes = items.map((_, i) => {
        const d = Math.min(1, Math.abs(i + 0.5 - pos) / REACH);
        return 1 + (boost * now.grow * (Math.cos(Math.PI * d) + 1)) / 2;
      });
      // Largo de la tira hasta `pos`, para anclarla en ese punto.
      let before = 0;
      let total = 0;
      sizes.forEach((s, i) => {
        const len = unit * s + GAP;
        before += len * clamp(pos - i, 0, 1);
        total += len;
      });
      const span = horizontal ? width - GAP : height;
      // Si la tira entra entera (pantallas enormes) queda centrada.
      let at = total <= span ? (span - total) / 2 : now.t * span - before;
      if (horizontal) {
        at += GAP;
        // La primera y la última, ya agrandadas, se corren hacia adentro hasta verse enteras.
        const first = Math.max(0, GAP - at) * clamp((1 - pos) * 2, 0, 1);
        const over = Math.max(0, at + total - GAP - span) * clamp((pos - count + 1) * 2, 0, 1);
        at += first - over;
      }
      // En la columna, que no pise el título ni el texto de abajo.
      else at = Math.max(0, Math.min(at, height - total));
      items.forEach((el, i) => {
        const s = sizes[i];
        const x = horizontal ? at : (width - base * s) / 2;
        const y = horizontal ? (height - base * RATIO * s) / 2 : at;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
        at += unit * s + GAP;
      });
    };

    const tick = () => {
      frame = 0;
      const k = still.matches || !wide.matches ? 1 : 0.12;
      now.t += (target.t - now.t) * k;
      now.grow += (target.grow - now.grow) * k;
      const moving = Math.abs(target.t - now.t) > 0.0002 || Math.abs(target.grow - now.grow) > 0.002;
      if (!moving) Object.assign(now, target);
      draw();
      if (moving) frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const aim = (t: number, grow: number) => {
      target.t = clamp(t, 0, 1);
      target.grow = grow;
      setActive(Math.min(count - 1, Math.floor(target.t * count)));
      run();
    };

    const onScroll = () => {
      if (wide.matches) return;
      const r = track.getBoundingClientRect();
      aim((window.innerHeight * 0.46 - r.top) / r.height, 1);
    };

    const measure = () => {
      const horizontal = wide.matches;
      width = track.clientWidth;
      base = horizontal ? width * part : Math.min(width * 0.44, 320);
      boost = horizontal ? grown : 1;
      if (horizontal) {
        track.style.height = "";
      } else {
        // Las del medio crecen: se reserva ese lugar para que la columna no se salga.
        track.style.height = `${count * (base * RATIO + GAP) + base * RATIO * boost * REACH}px`;
      }
      height = track.clientHeight;
      items.forEach((el) => {
        el.style.width = `${base}px`;
      });
      draw();
      onScroll();
    };

    const onMove = (e: PointerEvent) => {
      // La ventana de detalle vive adentro de la sección: ahí el mouse no mueve la tira.
      if (!wide.matches || (e.target as Element).closest("dialog")) return;
      const r = track.getBoundingClientRect();
      aim((e.clientX - r.left - GAP) / (r.width - GAP * 2), 1);
    };
    const onLeave = () => {
      if (!wide.matches) return;
      target.grow = 0;
      run();
    };

    focusRef.current = (i) => {
      if (wide.matches) {
        aim((i + 0.5) / count, 1);
      } else {
        const r = track.getBoundingClientRect();
        window.scrollBy({ top: r.top + ((i + 0.5) / count) * r.height - window.innerHeight * 0.46 });
      }
    };

    setActive(0);
    measure();
    setReady(true);
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    wide.addEventListener("change", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      wide.removeEventListener("change", measure);
      window.removeEventListener("scroll", onScroll);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, [count, part, grown]);

  const focusItem = useCallback((i: number) => focusRef.current(i), []);
  return { stageRef, trackRef, active, ready, focusItem };
}
