import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, Clock, HardDrive } from "lucide-react";
import { LANGS, neighbours, topicById, topics } from "@/lib/content";
import { duzMetin } from "@/lib/duz-metin";
import { highlight } from "@/lib/highlight";
import { Prose } from "@/components/prose";
import { CodeTabs } from "@/components/code-tabs";
import { LevelBadge } from "@/components/level-badge";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return topics.map((t) => ({ id: t.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = topicById((await params).id);
  return t ? { title: t.title, description: duzMetin(t.summary) } : {};
}

const DIFFICULTY: Record<string, string> = { Easy: "Kolay", Medium: "Orta", Hard: "Zor" };

function List({ title, items, tone }: { title: string; items: string[]; tone: "plus" | "minus" | "dot" }) {
  if (!items.length) return null;
  const mark = { plus: "+", minus: "−", dot: "•" }[tone];
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="font-heading font-semibold mb-3">{title}</h3>
      <ul className="space-y-2 font-serif text-[15px] leading-relaxed text-foreground/85">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2.5">
            <span className={cn("font-mono shrink-0", tone === "minus" ? "text-orchid" : "text-salmon")}>{mark}</span>
            <Prose className="prose-inline">{it}</Prose>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function TopicPage({ params }: Props) {
  const t = topicById((await params).id);
  if (!t) notFound();
  const { prev, next } = neighbours(t.id);
  const tabs = await Promise.all(
    LANGS.map(async (l) => ({ id: l.id, label: l.label, raw: t.code[l.id], html: await highlight(t.code[l.id], l.shiki) })),
  );

  return (
    <article className="mx-auto max-w-6xl px-5 pt-10">
      <nav className="font-mono text-xs text-muted-foreground mb-8 flex items-center gap-2">
        <Link href="/#konular" className="hover:text-foreground">
          Konular
        </Link>
        <span>/</span>
        <span>{t.category}</span>
      </nav>

      <header className="mb-12 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <LevelBadge level={t.level} />
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" /> {t.complexity.time}
          </span>
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <HardDrive className="w-3.5 h-3.5" /> {t.complexity.space}
          </span>
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">{t.title}</h1>
        <Prose className="prose-inline prose-lead mt-5">{t.summary}</Prose>
      </header>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <div className="min-w-0 space-y-10">
          <aside className="rounded-xl border border-cotinga bg-cotinga/25 p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-salmon mb-3">Senaryo</p>
            <Prose>{t.scenario}</Prose>
          </aside>

          <Prose>{t.body}</Prose>

          {t.pitfalls.length > 0 && (
            <section>
              <h2 className="font-heading text-2xl font-semibold mb-4">Tuzaklar</h2>
              <ul className="space-y-3">
                {t.pitfalls.map((p, i) => (
                  <li key={i} className="rounded-lg border-l-[3px] border-orchid bg-orchid/5 px-4 py-3">
                    <Prose className="prose-inline">{p}</Prose>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <List title="Artıları" items={t.pros} tone="plus" />
            <List title="Eksileri" items={t.cons} tone="minus" />
          </div>
          <List title="Nerede kullanılır" items={t.uses} tone="dot" />

          {t.selfCheck.length > 0 && (
            <section>
              <h2 className="font-heading text-2xl font-semibold mb-1">Kendini sına</h2>
              <p className="text-sm text-muted-foreground mb-4">Önce cevabını düşün, sonra aç.</p>
              <div className="space-y-3">
                {t.selfCheck.map((s, i) => (
                  <details key={i} className="group rounded-xl border border-border bg-card open:border-salmon/40">
                    <summary className="cursor-pointer list-none px-5 py-4 flex gap-3 font-serif text-[17px] leading-relaxed">
                      <span className="font-mono text-salmon text-sm pt-1">S{i + 1}</span>
                      <Prose className="prose-inline flex-1">{s.q}</Prose>
                      <span className="font-mono text-muted-foreground group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <div className="px-5 pb-5 pl-12">
                      <Prose>{s.a}</Prose>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start space-y-8">
          <section>
            <h2 className="font-heading text-xl font-semibold mb-1">Kod</h2>
            <p className="text-sm text-muted-foreground mb-3">
              Aynı çözüm dört dilde. Alttaki denemeler sonucu kontrol eder; dosyayı çalıştırırsan kendini sınar.
            </p>
            <div className="lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto rounded-xl">
              <CodeTabs tabs={tabs} />
            </div>
          </section>

          {t.practice.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-semibold mb-3">Pratik soruları</h2>
              <ul className="space-y-2">
                {t.practice.map((q) => (
                  <li key={q.id}>
                    <a
                      href={q.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm hover:border-salmon/50"
                    >
                      <span className="font-mono text-xs text-muted-foreground w-12">#{q.id}</span>
                      <span className="flex-1 truncate">{q.title}</span>
                      <span
                        className={cn(
                          "font-mono text-[11px]",
                          q.difficulty === "Easy" ? "text-warm-gray" : q.difficulty === "Medium" ? "text-salmon" : "text-orchid",
                        )}
                      >
                        {DIFFICULTY[q.difficulty]}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      <nav className="mt-20 grid gap-3 sm:grid-cols-2 border-t border-border pt-8">
        {prev ? (
          <Link href={`/topics/${prev.id}/`} className="group rounded-xl border border-border p-5 hover:border-salmon/50">
            <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
              <ChevronLeft className="w-3.5 h-3.5" /> Önceki
            </span>
            <span className="mt-1 block font-heading text-lg group-hover:text-salmon">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/topics/${next.id}/`} className="group rounded-xl border border-border p-5 text-right hover:border-salmon/50">
            <span className="flex items-center justify-end gap-1 font-mono text-xs text-muted-foreground">
              Sonraki <ChevronRight className="w-3.5 h-3.5" />
            </span>
            <span className="mt-1 block font-heading text-lg group-hover:text-salmon">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
