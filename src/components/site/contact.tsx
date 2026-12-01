import { profile } from "@/lib/data";
import { CopyEmail } from "./copy-email";
import { Section } from "./section";
import { useSite } from "./site-provider";

export function Contact() {
  const { t } = useSite();
  return (
    <Section id="contacto" title={t.sections.contacto}>
      <p className="max-w-[40ch] text-[clamp(1.2rem,2vw,1.45rem)] leading-snug text-muted">{t.contactLead}</p>
      <a
        href={`mailto:${profile.email}`}
        className="link mt-6 inline-block max-w-full break-all text-[clamp(1.6rem,4.4vw,3rem)] font-semibold leading-tight tracking-[-0.035em]"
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
      <p className="mt-10 text-sm text-subtle">{t.languages}</p>
    </Section>
  );
}
