import type { CSSProperties } from "react";
import { Section } from "./section";
import { useSite } from "./site-provider";

export function Skills() {
  const { t } = useSite();
  return (
    <Section id="habilidades" title={t.sections.habilidades}>
      <dl className="grid gap-x-10 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.skillGroups.map((group, col) => (
          <div key={group.label}>
            <dt className="text-sm text-muted">{group.label}</dt>
            <dd className="mt-2 grid gap-0.5 font-serif text-[1.6rem] leading-[1.3] tracking-[-0.015em]">
              {group.items.map((item) => (
                <span key={item} className="light-up" style={{ "--col": col } as CSSProperties}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
