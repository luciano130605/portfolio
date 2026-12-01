import { useSite } from "./site-provider";

export function Courses() {
  const { t } = useSite();
  return (
    <div id="cursos">
      <h2 className="font-serif text-[clamp(1.9rem,3.6vw,2.6rem)] leading-none tracking-[-0.02em]">{t.sections.cursos}</h2>
      <ul className="mt-8 border-t border-line sm:mt-10">
        {t.courses.map((course) => (
          <li key={course.title} className="border-b border-line">
            <a href={course.href} target="_blank" rel="noopener noreferrer" className="group block py-4">
              <p className="text-[17px] font-medium leading-snug">{course.title}</p>
              <p className="mt-1 flex flex-wrap justify-between gap-x-4 text-sm text-muted">
                <span>
                  {course.org}, <span className="num">{course.year}</span>
                </span>
                <span className="link group-hover:text-fg">{t.cta.cert}</span>
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
