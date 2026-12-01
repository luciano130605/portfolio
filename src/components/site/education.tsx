import { useSite } from "./site-provider";

export function Education() {
  const { t } = useSite();
  return (
    <div id="educacion">
      <h2 className="font-serif text-[clamp(1.9rem,3.6vw,2.6rem)] leading-none tracking-[-0.02em]">{t.sections.educacion}</h2>
      <ul className="mt-8 border-t border-line sm:mt-10">
        {t.education.map((item) => (
          <li key={item.title} className="border-b border-line py-4">
            <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-[17px] font-medium leading-snug">{item.title}</span>
              {"status" in item && (
                <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-live" />
                  {item.status}
                </span>
              )}
            </p>
            <p className="mt-1 flex flex-wrap justify-between gap-x-4 text-sm text-muted">
              <span>{item.school}</span>
              <span className="num">{item.dates}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
