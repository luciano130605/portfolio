import { Section } from "./section";
import { useSite } from "./site-provider";

export function Skills() {
  const { t } = useSite();
  return (
    <Section id="habilidades" title={t.sections.habilidades}>
      <dl className="grid gap-x-10 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.skillGroups.map((group) => (
          <div key={group.label}>
            <dt className="text-sm text-muted">{group.label}</dt>
            <dd className="mt-2 grid gap-1 text-[17px]">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
