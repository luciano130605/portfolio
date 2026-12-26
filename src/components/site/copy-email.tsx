import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useSite } from "./site-provider";

// Las dos hojas se borran trazo a trazo y en su lugar se dibuja el tilde. Al rato, al revés.
function CopyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="copy-icon size-4 shrink-0">
      <path pathLength={1} d="M16 12.9V17.1C16 20.6 14.6 22 11.1 22H6.9C3.4 22 2 20.6 2 17.1V12.9C2 9.4 3.4 8 6.9 8H11.1C14.6 8 16 9.4 16 12.9Z" />
      <path pathLength={1} d="M8 8V6.9C8 3.4 9.4 2 12.9 2H17.1C20.6 2 22 3.4 22 6.9V11.1C22 14.6 20.6 16 17.1 16H16" />
      <path pathLength={1} className="copy-check" d="M4 12.6L9.4 18L20 6.8" />
    </svg>
  );
}

export function CopyEmail({ className }: { className?: string }) {
  const { t } = useSite();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const el = document.createElement("textarea");
      el.value = profile.email;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    toast.success(t.cta.copied);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1900);
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      data-copied={copied || undefined}
      className={cn("inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg", className)}
    >
      <CopyIcon />
      {/* Los dos textos ocupan el mismo lugar, así lo de al lado no se corre. */}
      <span className="copy-label">
        <span aria-hidden={copied}>{t.cta.copy}</span>
        <span aria-hidden={!copied}>{t.cta.copied}</span>
      </span>
    </button>
  );
}
