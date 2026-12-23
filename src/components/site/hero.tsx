import { profile } from "@/lib/data";
import { CopyEmail } from "./copy-email";
import { useSite } from "./site-provider";
import { Sms } from "../icons/icons";

// Cada letra sube desde atrás de su renglón. El nombre completo queda como texto para lectores.
function Rise({ text, from }: { text: string; from: number }) {
  return (
    <span aria-hidden="true" className="rise">
      {Array.from(text).map((char, i) => (
        <span key={i} style={{ animationDelay: `${(from + i) * 28}ms` }}>
          {char}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const { t } = useSite();

  return (
    <section id="intro" className="grid gap-10 pt-32 pb-16 sm:pt-40 sm:pb-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
      <div>
        <h1 className="font-serif text-[clamp(3.4rem,10.5vw,8.25rem)] leading-[0.88] tracking-[-0.035em]">
          <span className="sr-only">{profile.name}</span>
          <Rise text={profile.shortName} from={0} />
          <Rise text={profile.lastName} from={4} />
        </h1>
      </div>

      <div className="hero-in-late">
        <p className="text-[clamp(1.1rem,1.6vw,1.3rem)] leading-relaxed">
          {t.introLead} <span className="text-muted">{t.intro.trim()}</span>
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={`mailto:${profile.email}`} className="btn">
            <Sms className="size-4" />
            {t.cta.write}
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link text-sm">
            {t.cta.github}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link text-sm">
            {t.cta.linkedin}
          </a>
          <CopyEmail />
        </div>
        <p className="mt-8 border-t border-line pt-4 text-sm text-muted">
          {t.locationLine}
        </p>
      </div>
    </section>
  );
}
