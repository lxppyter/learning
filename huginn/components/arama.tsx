"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { basliklardaAra, type BaslikSonucu } from "@/lib/arama";
import { tumDersler, dersAdresi, type Seviye } from "@/lib/mufredat";
import { SeviyeRozeti } from "./seviye-rozeti";

// Lesson address → level, to show the level of full-text results.
const SEVIYESI = new Map<string, Seviye>(tumDersler().map(({ asama, ders }) => [dersAdresi(asama.slug, ders.slug), ders.seviye]));

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Pagefind: the full-text index is built after `next build` (see the
// postbuild script) into out/pagefind. Its script is loaded only when the
// search box is first opened, and it downloads only the index chunks for the
// words being searched, so the site does not pay for search until it is used.
interface PagefindSonucu {
  url: string;
  excerpt: string;
  meta: { title?: string };
  sub_results?: { title: string; url: string; excerpt: string }[];
}
interface Pagefind {
  search: (q: string) => Promise<{ results: { data: () => Promise<PagefindSonucu> }[] } | null>;
}
let pagefindPromise: Promise<Pagefind | null> | null = null;
function pagefindYukle(): Promise<Pagefind | null> {
  if (!pagefindPromise) {
    // A plain dynamic import the bundler must not touch: the file only exists in the built site.
    const importUrl = new Function("u", "return import(u)") as (u: string) => Promise<Pagefind & {
      options: (o: object) => Promise<void>;
      init: () => void;
    }>;
    pagefindPromise = importUrl(`${BASE}/pagefind/pagefind.js`)
      .then(async (pf) => {
        await pf.options({ baseUrl: `${BASE}/`, excerptLength: 22 });
        pf.init();
        return pf;
      })
      .catch(() => null);
  }
  return pagefindPromise;
}

interface MetinSonucu {
  baslik: string;
  adres: string;
  alinti: string;
  bolum?: string;
}

const tabaniAt = (u: string) => (BASE && u.startsWith(BASE) ? u.slice(BASE.length) || "/" : u);
// Pagefind's page titles carry the site name ("2.8 API tasarımı · Huginn").
const siteAdiniAt = (t: string) => t.replace(/ · Huginn$/, "");

/** yazili: "aşama/ders" of the lessons that have a page. */
export function Arama({ yazili }: { yazili: string[] }) {
  const router = useRouter();
  const yaziliKume = useMemo(() => new Set(yazili), [yazili]);
  const [acik, setAcik] = useState(false);
  const [q, setQ] = useState("");
  const basliklar: BaslikSonucu[] = useMemo(() => basliklardaAra(q, yaziliKume), [q, yaziliKume]);
  const [metinler, setMetinler] = useState<MetinSonucu[]>([]);
  const [tamMetin, setTamMetin] = useState<"yukleniyor" | "hazir" | "yok">("yukleniyor");
  const [secili, setSecili] = useState(0);
  const girdi = useRef<HTMLInputElement>(null);
  const liste = useRef<HTMLDivElement>(null);
  const aramaNo = useRef(0);

  const kapat = useCallback(() => {
    setAcik(false);
    setQ("");
    setMetinler([]);
  }, []);

  // Ctrl+K / Cmd+K anywhere, or "/" when not typing in a field.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const yaziyor = e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setAcik((o) => !o);
      } else if (e.key === "/" && !yaziyor && !acik) {
        e.preventDefault();
        setAcik(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [acik]);

  useEffect(() => {
    if (!acik) return;
    girdi.current?.focus();
    pagefindYukle().then((pf) => setTamMetin(pf ? "hazir" : "yok"));
  }, [acik]);

  // Title matches are instant; full-text results follow after a short pause.
  useEffect(() => {
    const no = ++aramaNo.current;
    if (q.trim().length < 2) return;
    const zamanlayici = setTimeout(async () => {
      const pf = await pagefindYukle();
      if (!pf || no !== aramaNo.current) return;
      const res = await pf.search(q.trim());
      if (!res || no !== aramaNo.current) return;
      const veri = await Promise.all(res.results.slice(0, 8).map((r) => r.data()));
      if (no !== aramaNo.current) return;
      setMetinler(
        veri.map((d) => {
          // Pagefind splits a page by headings; point to the best-matching heading when there is one.
          const alt = d.sub_results?.find((s) => s.url !== d.url);
          return {
            baslik: siteAdiniAt(d.meta.title ?? d.url),
            adres: tabaniAt(alt?.url ?? d.url),
            alinti: alt?.excerpt ?? d.excerpt,
            bolum: alt?.title,
          };
        }),
      );
    }, 120);
    return () => clearTimeout(zamanlayici);
  }, [q]);

  // Lessons that also appear in the full-text list are shown only once, as titles.
  const baslikAdresleri = new Set(basliklar.map((t) => t.adres));
  const yalnizMetin = (q.trim().length < 2 ? [] : metinler).filter((t) => !baslikAdresleri.has(t.adres.split("#")[0]));
  const ogeler = [...basliklar.map((t) => t.adres), ...yalnizMetin.map((t) => t.adres)];

  function git(adres: string) {
    kapat();
    router.push(adres);
  }

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSecili((a) => Math.min(a + 1, ogeler.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSecili((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && ogeler[secili]) {
      e.preventDefault();
      git(ogeler[secili]);
    } else if (e.key === "Escape") {
      kapat();
    }
  }

  useEffect(() => {
    liste.current?.querySelector(`[data-i="${secili}"]`)?.scrollIntoView({ block: "nearest" });
  }, [secili]);

  const satir = (i: number) =>
    `block w-full rounded px-3 py-2.5 text-left ${i === secili ? "bg-raised-2 text-bright" : "text-pale hover:bg-raised-2/60"}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setAcik(true)}
        className="flex h-8 items-center gap-2 rounded border border-rule px-2.5 text-muted hover:border-signal hover:text-pale"
        aria-label="Sitede ara"
      >
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        <span className="hidden text-[13px] md:inline">Ara</span>
        <kbd className="hidden rounded border border-rule px-1.5 font-mono text-[10px] text-muted md:inline">Ctrl K</kbd>
      </button>

      {acik && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-ground/70 px-4 pt-[12vh] backdrop-blur-sm"
          onMouseDown={(e) => e.target === e.currentTarget && kapat()}
        >
          <div role="dialog" aria-modal="true" aria-label="Arama" className="w-full max-w-2xl overflow-hidden rounded-lg border border-rule-strong bg-raised shadow-2xl">
            <div className="flex items-center gap-3 border-b border-rule px-4">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-muted" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input
                ref={girdi}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setSecili(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Ders, kavram ya da terim ara…"
                className="h-14 w-full bg-transparent text-[15px] text-bright outline-none placeholder:text-muted"
                aria-label="Arama"
                spellCheck={false}
                autoComplete="off"
              />
              <kbd className="rounded border border-rule px-1.5 font-mono text-[10px] text-muted">Esc</kbd>
            </div>

            <div ref={liste} className="max-h-[60vh] overflow-y-auto p-2">
              {!q.trim() && (
                <p className="px-3 py-6 text-center text-[13px] text-muted">
                  Örnek: <span className="text-pale">2.8</span>, <span className="text-pale">raft</span>,{" "}
                  <span className="text-pale">önbellek</span>, <span className="text-pale">thundering herd</span>,{" "}
                  <span className="text-pale">idempotency</span>
                </p>
              )}

              {basliklar.length > 0 && (
                <>
                  <div className="px-3 pt-2 pb-1 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Dersler</div>
                  {basliklar.map((t, i) => (
                    <button key={t.adres} data-i={i} className={satir(i)} onMouseEnter={() => setSecili(i)} onClick={() => git(t.adres)}>
                      <span className="font-mono text-[13px] text-rose">{t.no}</span> <span className="text-[14.5px]">{t.baslik}</span>
                      <span className="ml-2 align-middle"><SeviyeRozeti seviye={t.seviye} size="sm" /></span>
                      <span className="block text-[12px] text-muted">{t.yer}</span>
                    </button>
                  ))}
                </>
              )}

              {yalnizMetin.length > 0 && (
                <>
                  <div className="px-3 pt-3 pb-1 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Sayfa içeriği</div>
                  {yalnizMetin.map((t, j) => {
                    const i = basliklar.length + j;
                    const seviye = SEVIYESI.get(t.adres.split("#")[0]);
                    return (
                      <button key={t.adres + j} data-i={i} className={satir(i)} onMouseEnter={() => setSecili(i)} onClick={() => git(t.adres)}>
                        <span className="text-[14.5px]">{t.baslik}</span>
                        {t.bolum && <span className="ml-2 text-[12.5px] text-muted">› {t.bolum}</span>}
                        {seviye && (
                          <span className="ml-2 align-middle"><SeviyeRozeti seviye={seviye} size="sm" /></span>
                        )}
                        <span
                          className="search-excerpt mt-0.5 block text-[12.5px] leading-relaxed text-muted"
                          dangerouslySetInnerHTML={{ __html: t.alinti }}
                        />
                      </button>
                    );
                  })}
                </>
              )}

              {q.trim() && !basliklar.length && !yalnizMetin.length && (
                <p className="px-3 py-6 text-center text-[13px] text-muted">
                  {tamMetin === "yok" ? "Başlıklarda bulunamadı. Tam metin araması yalnızca derlenmiş sitede çalışır." : "Sonuç yok."}
                </p>
              )}
            </div>

            <div className="flex gap-4 border-t border-rule px-4 py-2 font-mono text-[10.5px] text-muted">
              <span>↑↓ seç</span>
              <span>Enter aç</span>
              <span>Esc kapat</span>
              <span className="ml-auto">{tamMetin === "yok" ? "yalnızca başlıklar" : "başlık + tam metin"}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
