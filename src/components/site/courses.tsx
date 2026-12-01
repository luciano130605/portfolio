import { Section } from "./section";
import { useSite } from "./site-provider";

export function Courses() {
  const { t } = useSite();
  return (
    <Section id="cursos" title={t.sections.cursos}>
      <ul className="border-t border-line md:border-t-0">
        {t.courses.map((course) => (
          <li key={course.title} className="border-b border-line">
            <a
              href={course.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
            >
              <div>
                <p className="text-[17px] font-medium leading-snug">{course.title}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {course.org}, <span className="num">{course.year}</span>
                </p>
              </div>
              <span className="link text-sm text-muted group-hover:text-fg">{t.cta.cert}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
