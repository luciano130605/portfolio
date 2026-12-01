import { profile } from "@/lib/data";
import { Clock } from "./clock";
import { CopyEmail } from "./copy-email";
import { useSite } from "./site-provider";
import { Sms } from "../icons/icons";

export function Hero() {
  const { t, lang } = useSite();

  return (
    <section id="intro" className="grid gap-10 pt-32 pb-16 sm:pt-40 sm:pb-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
      <div className="hero-in">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-live" />
            {t.available}
          </span>
        </p>
        <h1 className="mt-6 font-serif text-[clamp(3.4rem,10.5vw,8.25rem)] leading-[0.88] tracking-[-0.035em]">
          {profile.shortName}
          <br />
          {profile.lastName}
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
          {t.locationLine}, <span className="text-subtle">{t.clockLabel.toLowerCase()}</span> <Clock lang={lang} />
        </p>
      </div>
    </section>
  );
}
