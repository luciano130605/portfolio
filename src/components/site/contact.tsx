import { profile } from "@/lib/data";
import { CopyEmail } from "./copy-email";
import { useSite } from "./site-provider";

export function Contact() {
  const { t } = useSite();
  return (
    <section id="contacto" className="border-t border-line py-16 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <h2 className="font-serif text-[clamp(1.9rem,3.6vw,2.6rem)] leading-none tracking-[-0.02em]">{t.sections.contacto}</h2>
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
            <a href="/LucianodelaPena-CV.pdf" download className="link text-sm">
              {t.cta.cv}
            </a>
          </div>
          <p className="mt-10 text-sm text-subtle">{t.languages}</p>
        </div>
      </div>
    </section>
  );
}
