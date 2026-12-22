"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { adimlar, adresCoz, adresYaz, REHBER, sonucMu, type Soru } from "@/lib/rehber";

// "hashchange" covers links and edited addresses, "popstate" the back button.
const EVENTS = ["hashchange", "popstate"];
const subscribe = (onChange: () => void) => {
  for (const e of EVENTS) window.addEventListener(e, onChange);
  return () => {
    for (const e of EVENTS) window.removeEventListener(e, onChange);
  };
};

/**
 * pushState, not location.hash: Next.js adds its own data to the history entry,
 * and without it "back" from a topic would change the address but not the page.
 */
function writeAnswers(answers: number[]) {
  window.history.pushState(null, "", window.location.pathname + adresYaz(answers));
  window.dispatchEvent(new Event("hashchange"));
}

/**
 * Asks one question at a time and ends at the topics that fit. The answers live
 * in the address, so the browser's back button undoes the last one.
 */
export function Guide({ topics }: { topics: Record<string, { title: string; summary: string }> }) {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const { verilen, simdi } = adimlar(adresCoz(hash));
  const cevaplar = verilen.map((v) => v.cevap);
  const node = REHBER[simdi];

  // After an answer, keyboard and screen reader users continue from the new question.
  const heading = useRef<HTMLHeadingElement>(null);
  const answered = useRef(false);
  useEffect(() => {
    if (answered.current) heading.current?.focus();
  }, [simdi]);

  const go = (next: number[]) => {
    answered.current = true;
    writeAnswers(next);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section className="min-w-0">
        {sonucMu(node) ? (
          <div className="rounded-xl border border-cotinga bg-cotinga/20 p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-salmon mb-3">Bunu dene</p>
            <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 font-heading text-3xl font-semibold tracking-tight outline-none">
              {node.baslik}
            </h2>
            <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed">{node.neden}</p>
            <p className="mt-5 max-w-2xl rounded-lg border-l-[3px] border-orchid bg-orchid/5 px-4 py-3 font-serif leading-relaxed">
              <strong className="font-semibold">Önce şunu kontrol et:</strong> {node.kontrol}
            </p>
            <ul className="mt-8 space-y-3">
              {node.konular.map((id) => (
                <li key={id}>
                  <Link
                    href={`/topics/${id}/`}
                    className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 hover:border-salmon/50"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-heading text-lg font-semibold group-hover:text-salmon">{topics[id].title}</span>
                      <span className="mt-1 text-[15px] leading-relaxed text-muted-foreground line-clamp-2">{topics[id].summary}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-salmon" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <p className="font-mono text-xs text-salmon mb-3">Soru {verilen.length + 1}</p>
            <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 font-heading text-2xl sm:text-3xl font-semibold tracking-tight outline-none">
              {node.soru}
            </h2>
            {node.ipucu && <p className="mt-3 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground">{node.ipucu}</p>}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {node.secenekler.map((s, i) => (
                <li key={s.metin}>
                  <button
                    onClick={() => go([...cevaplar, i])}
                    className="h-full w-full rounded-xl border border-border bg-card px-5 py-4 text-left transition-colors hover:border-salmon/50 hover:bg-secondary/60"
                  >
                    <span className="block text-[17px] leading-snug">{s.metin}</span>
                    {s.ornek && <span className="mt-1 block text-sm text-muted-foreground">{s.ornek}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {verilen.length > 0 && (
          <div className="mt-6 flex gap-3 text-sm">
            <button
              onClick={() => go(cevaplar.slice(0, -1))}
              className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> Geri
            </button>
            <button
              onClick={() => go([])}
              className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="h-4 w-4" /> Baştan başla
            </button>
          </div>
        )}
      </section>

      {verilen.length > 0 && (
        <aside className="lg:border-l lg:border-border lg:pl-8">
          <h2 className="font-heading font-semibold mb-4">Cevapların</h2>
          <ol className="space-y-4">
            {verilen.map((v, i) => {
              const soru = REHBER[v.id] as Soru;
              return (
                <li key={v.id}>
                  <button onClick={() => go(cevaplar.slice(0, i))} title="Bu soruya dön" className="group text-left">
                    <span className="block text-sm text-muted-foreground">{soru.soru}</span>
                    <span className="block leading-snug group-hover:text-salmon">{soru.secenekler[v.cevap].metin}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>
      )}
    </div>
  );
}
