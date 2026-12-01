import { useState } from "react";
import { toast } from "sonner";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useSite } from "./site-provider";
import { Copy, CopyCheck } from "../icons/icons";

export function CopyEmail({ className }: { className?: string }) {
  const { t } = useSite();
  const [copied, setCopied] = useState(false);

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
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className={cn("inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg", className)}
    >
      {copied ? <CopyCheck className="size-4" /> : <Copy className="size-4" />}
      {copied ? t.cta.copied : t.cta.copy}
    </button>
  );
}
