import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="grid gap-6 border-t border-line py-14 sm:py-20 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10"
    >
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] md:sticky md:top-24 md:self-start">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
