import { flushSync } from "react-dom";

/**
 * Aplica un cambio con View Transitions. `kind` queda en <html data-vt> mientras dura, para que
 * el CSS sepa qué animación usar. Sin soporte, o con movimiento reducido, el cambio es directo.
 */
export function withTransition(kind: string, change: () => void, onEnd?: () => void) {
  const update = () => flushSync(change);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) {
    update();
    onEnd?.();
    return;
  }
  const root = document.documentElement;
  root.dataset.vt = kind;
  const transition = document.startViewTransition(update);
  // Si se interrumpe con otra, `ready` se rechaza: no es un error.
  transition.ready.catch(() => {});
  transition.finished.finally(() => {
    if (root.dataset.vt === kind) delete root.dataset.vt;
    onEnd?.();
  });
}
