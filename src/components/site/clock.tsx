import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

export function Clock({ lang }: { lang: "es" | "en" }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) return <span className="num">--:--</span>;
  const time = new Intl.DateTimeFormat(lang === "es" ? "es-AR" : "en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: lang === "en",
    timeZone: profile.timezone,
  }).format(now);
  return <time className="num">{time}</time>;
}
