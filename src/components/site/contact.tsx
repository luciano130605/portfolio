import { profile } from "@/lib/data";
import { CopyEmail } from "./copy-email";
import { useSite } from "./site-provider";

/**
 * El contacto es el pie: queda fijo atrás de la página y se descubre al llegar al final. Va con el
 * tema contrario. En pantallas muy bajas no se fija, para que nunca quede contenido tapado.
 */
export function Contact() {
  const { t, theme } = useSite();
  return (
    <footer
      data-theme={theme === "dark" ? "light" : "dark"}
      aria-labelledby="contacto-titulo"
      onFocus={(e) => {
        // Con el teclado se puede llegar acá mientras la página todavía lo tapa.
        if (e.target.matches(":focus-visible")) window.scrollTo({ top: document.documentElement.scrollHeight });
      }}
      className="bottom-0 z-0 flex flex-col justify-between overflow-hidden bg-bg text-fg sm:min-h-[64svh] [@media(min-height:640px)]:sticky"
    >
      <div className="mx-auto grid w-full max-w-[1120px] gap-8 px-5 pt-14 pb-16 sm:px-8 sm:pt-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <h2
            id="contacto-titulo"
            className="font-serif text-[clamp(1.9rem,3.6vw,2.6rem)] leading-none tracking-[-0.02em]"
          >
            {t.sections.contacto}
          </h2>
          {t.contactLead && <p className="mt-5 max-w-[36ch] text-muted">{t.contactLead}</p>}
        </div>
        <div>
          <a
            href={`mailto:${profile.email}`}
            className="link inline-block max-w-full font-serif text-[clamp(1.5rem,4.2vw,2.75rem)] leading-tight tracking-[-0.02em] [overflow-wrap:anywhere]"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CopyEmail />
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link text-sm">
              {t.cta.github}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link text-sm">
              {t.cta.linkedin}
            </a>
          </div>
          <p className="mt-10 text-sm text-muted">{t.languages}</p>
        </div>
      </div>
      <p className="footer-name text-center font-serif whitespace-nowrap">{profile.name}</p>
    </footer>
  );
}
