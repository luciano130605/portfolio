import { profile } from "@/lib/data";
import { Contact } from "./contact";
import { Courses } from "./courses";
import { Education } from "./education";
import { Header } from "./header";
import { Hero } from "./hero";
import { Projects } from "./projects";
import { Skills } from "./skills";
import { useSite } from "./site-provider";
import { useActiveSection } from "./use-active-section";

export function Portfolio() {
  const { t } = useSite();
  const activeId = useActiveSection();

  return (
    <div className="relative min-h-dvh overflow-x-clip text-fg">
      <a
        href="#proyectos"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        {t.cta.skip}
      </a>

      <Header activeId={activeId} />

      <main className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <Hero />
        <Projects />
        <section className="grid gap-14 border-t border-line py-14 sm:py-20 lg:grid-cols-2 lg:gap-12">
          <Education />
          <Courses />
        </section>
        <Skills />
        <Contact />
      </main>

      <footer className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-wrap justify-between gap-2 border-t border-line py-8 text-sm text-muted">
        <span>{profile.name}</span>
        <span>{t.footerNote}</span>
        </div>
      </footer>
    </div>
  );
}
