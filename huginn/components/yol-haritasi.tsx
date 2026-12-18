"use client";

import Link from "next/link";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import {
  ilerlemeAnligi,
  ilerlemeOzeti,
  ilerlemeyiCoz,
  ilerlemeyiDinle,
  ilerlemeyiSil,
  okunduIsaretle,
} from "@/lib/ilerleme";
import type { Seviye } from "@/lib/mufredat";
import { SEVIYE_ADI, SEVIYE_IPUCU } from "@/lib/seviyeler";

export interface HaritaDersi {
  slug: string;
  no: string;
  baslik: string;
  href: string;
  seviye: Seviye;
  yazildi: boolean;
}
export interface HaritaAsamasi {
  slug: string;
  baslik: string;
  ozet: string;
  dersler: HaritaDersi[];
}

/** Marks the lesson as read when its page is opened. */
export function OkunduIsareti({ ders }: { ders: string }) {
  useEffect(() => okunduIsaretle(ders), [ders]);
  return null;
}

export function YolHaritasi({ asamalar }: { asamalar: HaritaAsamasi[] }) {
  // Empty until mounted, so the static HTML and the first render agree.
  const raw = useSyncExternalStore(ilerlemeyiDinle, ilerlemeAnligi, () => null);
  const mounted = raw !== null;
  const read = useMemo(() => (raw === null ? new Set<string>() : ilerlemeyiCoz(raw)), [raw]);

  const all = asamalar.flatMap((a) => a.dersler);
  const yazilan = new Set(all.filter((d) => d.yazildi).map((d) => d.slug));
  const { okunan: done, siradaki } = ilerlemeOzeti(all.map((d) => d.slug), yazilan, read);
  const next = all.find((d) => d.slug === siradaki);
  const nextStage = next && asamalar.findIndex((a) => a.dersler.includes(next));

  return (
    <>
      <div className="mt-10 grid gap-6 border-y border-rule py-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <div className="font-mono text-[10.5px] tracking-[0.18em] text-muted uppercase">İlerlemen</div>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="font-serif text-4xl text-pale tabular-nums">{mounted ? done : "–"}</span>
            <span className="text-muted">/ {yazilan.size} yazılmış ders</span>
          </div>
          <div className="mt-3 h-1.5 w-full max-w-md overflow-hidden rounded-full bg-raised-2">
            <div className="h-full bg-signal transition-[width]" style={{ width: `${yazilan.size ? (done / yazilan.size) * 100 : 0}%` }} />
          </div>
          <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-muted">
            Rehberde {all.length} ders var; yazılmamış olanlar soluk görünür. Açtığın dersler kendiliğinden
            işaretlenir; işarete tıklayarak değiştirebilirsin. Bilgi yalnızca bu tarayıcıda tutulur.
            {mounted && done > 0 && (
              <>
                {" "}
                <button
                  type="button"
                  onClick={() => confirm("Bütün işaretler silinsin mi?") && ilerlemeyiSil()}
                  className="underline decoration-rule underline-offset-4 hover:text-pale"
                >
                  Sıfırla
                </button>
              </>
            )}
          </p>
        </div>
        {mounted && next && nextStage !== undefined && (
          <Link href={next.href} className="group block rounded-lg border border-signal/50 bg-tint px-5 py-4 hover:border-signal">
            <div className="font-mono text-[10.5px] tracking-[0.18em] text-signal uppercase">
              {done === 0 ? "Buradan başla" : "Kaldığın yer"} · Aşama {nextStage + 1}
            </div>
            <div className="mt-1 text-pale group-hover:text-bright">
              <span className="font-mono text-[13px] text-rose">{next.no}</span> {next.baslik} →
            </div>
          </Link>
        )}
        {mounted && !next && yazilan.size > 0 && (
          <div className="rounded-lg border border-rule px-5 py-4 text-pale">Yazılmış bütün dersleri açtın.</div>
        )}
      </div>

      <ol className="mt-4">
        {asamalar.map((a, i) => {
          const hazir = a.dersler.filter((d) => d.yazildi);
          const n = hazir.filter((d) => read.has(d.slug)).length;
          const complete = mounted && hazir.length > 0 && n === hazir.length && hazir.length === a.dersler.length;
          return (
            <li key={a.slug} id={a.slug} className="grid scroll-mt-24 gap-6 border-b border-rule py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="flex items-baseline gap-4">
                  <span className={`font-serif text-5xl tabular-nums ${complete ? "text-tk-string" : "text-signal"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase tabular-nums">
                    {mounted ? n : 0} / {a.dersler.length}
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-pale">{a.baslik}</h2>
                <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted">
                  <span className="font-accent text-[16px] text-pale">Bu aşamada: </span>
                  {a.ozet}
                </p>
                <SeviyeKarisimi dersler={a.dersler} />
              </div>
              <ul className="space-y-0.5">
                {a.dersler.map((d) => {
                  const isRead = read.has(d.slug);
                  return (
                    <li key={d.slug} className={`group flex items-center gap-3 rounded px-2 py-1.5 ${d.yazildi ? "hover:bg-raised" : ""}`}>
                      {d.yazildi ? (
                        <button
                          type="button"
                          onClick={() => okunduIsaretle(d.slug, !isRead)}
                          aria-pressed={isRead}
                          aria-label={isRead ? `${d.no} işaretini kaldır` : `${d.no} okundu olarak işaretle`}
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border text-[10px] leading-none ${
                            isRead ? "border-tk-string bg-tk-string/15 text-tk-string" : "border-rule-strong text-transparent hover:border-signal"
                          }`}
                        >
                          ✓
                        </button>
                      ) : (
                        <span aria-hidden className="h-4 w-4 shrink-0 rounded-sm border border-dashed border-rule" />
                      )}
                      {d.yazildi ? (
                        <Link href={d.href} className={`flex-1 ${isRead ? "text-muted" : "text-pale"} hover:text-bright`}>
                          <span className="font-mono text-[12px] text-rose">{d.no}</span> {d.baslik}
                        </Link>
                      ) : (
                        <span className="flex-1 text-muted/60" title="Henüz yazılmadı">
                          <span className="font-mono text-[12px]">{d.no}</span> {d.baslik}
                        </span>
                      )}
                      <span lang="en" title={SEVIYE_IPUCU[d.seviye]} className={`level-badge level-sm level-${d.seviye} ${d.yazildi ? "" : "opacity-50"}`}>
                        {SEVIYE_ADI[d.seviye]}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function SeviyeKarisimi({ dersler }: { dersler: HaritaDersi[] }) {
  const count = (s: Seviye) => dersler.filter((d) => d.seviye === s).length;
  return (
    <div lang="en" className="mt-5 flex gap-4 font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">
      {(["junior", "mid", "senior"] as Seviye[]).map((s) =>
        count(s) ? (
          <span key={s} className="flex items-center gap-1.5">
            <span className={`level-dot level-${s}`} /> {count(s)} {SEVIYE_ADI[s]}
          </span>
        ) : null,
      )}
    </div>
  );
}
