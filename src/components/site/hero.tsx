import { profile } from "@/lib/data";
import { Clock } from "./clock";
import { CopyEmail } from "./copy-email";
import { useSite } from "./site-provider";
import { Sms } from "../icons/icons";

export function Hero() {
  const { t, lang } = useSite();

  return (
    <section id="intro" className="pt-32 pb-16 sm:pt-40 sm:pb-24">
      <h1 className="hero-in text-[clamp(3.2rem,10vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
        {profile.shortName}
        <br />
        {profile.lastName}
      </h1>

      <div className="hero-in-late mt-12 grid gap-8 md:mt-16 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-subtle">{t.locationLine}</dt>
            <dd className="mt-0.5 text-muted">
              {t.clockLabel} <Clock lang={lang} />
            </dd>
          </div>
          <div className="flex items-start gap-2 text-muted">
            <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-live" />
            <dd>{t.available}</dd>
          </div>
        </dl>

        <div>
          <p className="max-w-[30ch] text-[clamp(1.35rem,2.4vw,1.75rem)] leading-[1.3] tracking-[-0.015em]">
            {t.introLead} <span className="text-muted">{t.intro.trim()}</span>
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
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
        </div>
      </div>
    </section>
  );
}
