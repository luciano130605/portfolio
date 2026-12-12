import { nav, profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useSite } from "./site-provider";
import { DarkIcon, FlagAR, FlagUS, LightIcon } from "../icons/icons";

export function Header({ activeId }: { activeId: string }) {
  const { t, lang, theme, toggleLang, toggleTheme } = useSite();
  const links = nav.filter((item) => item.id !== "intro");

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#intro" className="font-serif text-[19px] tracking-[-0.01em]">
          {profile.name}
        </a>

        <div className="flex items-center gap-1 md:gap-6">
          <nav className="hidden items-center gap-5 md:flex" aria-label="Principal">
            {links.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeId === item.id ? "true" : undefined}
                className={cn(
                  "text-sm transition-colors hover:text-fg",
                  activeId === item.id ? "text-fg" : "text-muted",
                )}
              >
                {t.nav[item.id]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === "es" ? t.cta.langEn : t.cta.langEs}
              className="grid h-9 min-w-9 place-items-center rounded-md px-2 text-[13px] font-medium text-muted transition-colors hover:bg-elevated hover:text-fg"
            >
              <span className="md:hidden">
                {lang === "es" ? (
                  <FlagUS className="h-[15px] w-[22px] rounded-[3px] ring-1 ring-line" />
                ) : (
                  <FlagAR className="h-[15px] w-[22px] rounded-[3px] ring-1 ring-line" />
                )}
              </span>
              <span className="hidden md:inline">{lang === "es" ? "EN" : "ES"}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.cta.themeLight : t.cta.themeDark}
              className="grid size-9 place-items-center rounded-md text-muted transition-colors hover:bg-elevated hover:text-fg"
            >
              {theme === "dark" ? <DarkIcon className="size-4" /> : <LightIcon className="size-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
