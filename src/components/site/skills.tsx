import { Section } from "./section";
import { useSite } from "./site-provider";

export function Skills() {
  const { t } = useSite();
  return (
    <Section id="habilidades" title={t.sections.habilidades}>
      <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {t.skillGroups.map((group) => (
          <div key={group.label}>
            <dt className="text-sm text-muted">{group.label}</dt>
            <dd className="mt-1.5 text-[17px] leading-relaxed">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
