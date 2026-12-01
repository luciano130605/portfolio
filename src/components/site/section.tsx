import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("border-t border-line py-14 sm:py-20", className)}>
      <h2 className="font-serif text-[clamp(1.9rem,3.6vw,2.6rem)] leading-none tracking-[-0.02em]">{title}</h2>
      <div className="mt-8 min-w-0 sm:mt-10">{children}</div>
    </section>
  );
}
