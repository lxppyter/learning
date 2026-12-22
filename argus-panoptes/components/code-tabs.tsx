"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { CodeLang } from "@/lib/content/meta";
import { cn } from "@/lib/utils";

export interface CodeTab {
  id: CodeLang;
  label: string;
  html: string;
  raw: string;
}

const KEY = "argus-dil";

/** The same solution in six languages. The chosen language is remembered across topics. */
export function CodeTabs({ tabs }: { tabs: CodeTab[] }) {
  const [active, setActive] = useState<CodeLang>("ts");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY) as CodeLang | null;
    // Restoring a saved choice after hydration; the first paint shows TypeScript.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && tabs.some((t) => t.id === saved)) setActive(saved);
  }, [tabs]);

  const choose = (id: CodeLang) => {
    setActive(id);
    try {
      localStorage.setItem(KEY, id);
    } catch {}
  };

  const tab = tabs.find((t) => t.id === active) ?? tabs[0];

  const copy = async () => {
    await navigator.clipboard.writeText(tab.raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="rounded-xl border border-border bg-code overflow-hidden">
      <div className="flex items-center justify-between border-b border-border bg-card/60 pr-2">
        <div role="tablist" aria-label="Dil" className="flex overflow-x-auto overflow-y-hidden">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={t.id === tab.id}
              onClick={() => choose(t.id)}
              className={cn(
                "px-1.5 sm:px-3.5 py-2.5 font-mono text-xs whitespace-nowrap border-b-2 -mb-px transition-colors",
                t.id === tab.id ? "border-salmon text-salmon" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button onClick={copy} aria-label="Kodu kopyala" className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary">
          {copied ? <Check className="w-4 h-4 text-salmon" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <div role="tabpanel" className="shiki-panel" dangerouslySetInnerHTML={{ __html: tab.html }} />
    </div>
  );
}
