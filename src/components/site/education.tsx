import { Section } from "./section";
import { useSite } from "./site-provider";

export function Education() {
  const { t } = useSite();
  return (
    <Section id="educacion" title={t.sections.educacion}>
      <ul className="border-t border-line md:border-t-0">
        {t.education.map((item) => (
          <li key={item.title} className="grid gap-1 border-b border-line py-4 first:pt-4 sm:grid-cols-[1fr_auto] sm:gap-6 md:first:pt-0">
            <div>
              <p className="text-[17px] font-medium leading-snug">{item.title}</p>
              <p className="mt-0.5 text-sm text-muted">{item.school}</p>
            </div>
            <p className="num text-sm text-muted">{item.dates}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
