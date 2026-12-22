"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { CATEGORIES, type Level, type TopicCard } from "@/lib/content/meta";
import { LevelBadge } from "@/components/level-badge";
import { aramaMetni, uyar } from "@/lib/arama";
import { cn } from "@/lib/utils";

const LEVELS: Level[] = ["Junior", "Mid", "Senior"];

/** The topic list on the home page: search, level filter, grouped by category. */
export function TopicBrowser({ cards }: { cards: TopicCard[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<Level | null>(null);

  const index = useMemo(() => cards.map((c) => ({ card: c, text: aramaMetni(c) })), [cards]);

  const shown = index
    .filter(({ card, text }) => (!level || card.level === level) && uyar(text, query))
    .map(({ card }) => card);

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center mb-10">
        <label className="relative flex-1 max-w-md">
          <span className="sr-only">Konu ara</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Konu ara: heap, tree, sliding window…"
            className="w-full h-11 rounded-lg border border-input bg-card pl-9 pr-3 text-[15px] placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
        </label>
        <div className="flex gap-1.5" role="group" aria-label="Seviye">
          {[null, ...LEVELS].map((l) => (
            <button
              key={l ?? "hepsi"}
              onClick={() => setLevel(l)}
              aria-pressed={level === l}
              className={cn(
                "h-9 px-3 rounded-full border font-mono text-xs transition-colors",
                level === l ? "border-salmon bg-salmon/10 text-salmon" : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {l ?? "Hepsi"}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 && <p className="text-muted-foreground py-16 text-center">Bu aramaya uyan konu yok. Başka bir kelime dene.</p>}

      {CATEGORIES.map((cat, ci) => {
        const list = shown.filter((c) => c.category === cat.name);
        if (!list.length) return null;
        return (
          <section key={cat.name} className="mb-16">
            <div className="flex items-baseline gap-3 mb-1">
              <span className="font-mono text-xs text-salmon">0{ci + 1}</span>
              <h2 className="font-heading text-2xl font-semibold tracking-tight">{cat.plural}</h2>
              <span className="font-mono text-xs text-muted-foreground">{list.length}</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-2xl">{cat.blurb}</p>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/topics/${c.id}/`}
                    className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-salmon/50 hover:bg-secondary/60"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <LevelBadge level={c.level} />
                      <span className="font-mono text-[11px] text-muted-foreground truncate">{c.complexity.time}</span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold leading-snug group-hover:text-salmon transition-colors">{c.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground line-clamp-3">{c.summary}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
