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

      {/* La página tapa el pie, que queda fijo atrás y se descubre al llegar al final. */}
      <div className="relative z-10 bg-bg">
        <main className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <Hero />
          <Projects />
          <section className="grid gap-14 border-t border-line py-14 sm:py-20 lg:grid-cols-2 lg:gap-12">
            <Education />
            <Courses />
          </section>
          <Skills />
        </main>
        {/* Destino del menú: el pie está fijo, así que el ancla va al final de la página. */}
        <div id="contacto" />
      </div>
      <Contact />
    </div>
  );
}
