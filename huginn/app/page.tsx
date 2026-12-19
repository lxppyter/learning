import Link from "next/link";
import { ReportError } from "@/components/report-error";
import { En } from "@/components/en";
import { ASAMALAR, dersAdresi, kontrolEt, seviyeSayilari, tumDersler } from "@/lib/mufredat";
import { dersSayfalari } from "@/lib/sayfalar";
import { SEVIYE_ADI } from "@/lib/seviyeler";

const HOW = [
  { t: "Senaryo", d: "Her konu gerçek bir durumla açılır: çöken bir site, yavaşlayan bir sorgu, büyüyen bir ekip." },
  { t: "Takas", d: "Her seçenek ne kazandırdığı, neye mal olduğu ve ne zaman seçileceğiyle yan yana konur." },
  { t: "Kabaca hesap", d: "Kararlar sayılarla verilir: saniyede kaç istek, ne kadar depolama, ne kadar bant genişliği." },
  { t: "Kendini sına", d: "Her dersin sonunda cevabı gizli sorular ve üç seviyede mülakat cevapları." },
];

export default function Home() {
  // Fails the build if a lesson page exists that lib/mufredat.ts does not know.
  const pages = dersSayfalari();
  kontrolEt(pages);
  const written = new Set(pages);
  const sayilar = seviyeSayilari();
  const ilk = tumDersler().find((k) => written.has(`${k.asama.slug}/${k.ders.slug}`));
  const STATS = [
    { n: String(ASAMALAR.length), l: "aşama" },
    { n: String(tumDersler().length), l: "ders" },
    { n: "3", l: "seviye" },
    { n: String(written.size), l: "hazır ders" },
  ];
  return (
    <div className="px-6 py-10 md:px-12">
      {/* Masthead: a newspaper-style top line, then an asymmetric 12-column
          grid. Hairlines, flush-left type and numbered columns carry the
          structure instead of boxes and glows. */}
      <section aria-labelledby="hero-title">
        <div className="flex items-baseline justify-between border-t-4 border-pale pt-3 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
          <span>
            <En>Huginn</En> <span className="text-signal">·</span> Türkçe sistem tasarımı rehberi
          </span>
          <span className="font-rune text-[15px] tracking-normal text-signal">ᚺ</span>
        </div>
        <div className="mt-2 border-t border-rule" />

        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 xl:col-span-8">
            <div className="font-mono text-[11px] tracking-[0.2em] text-signal uppercase">01 — Yöntem</div>
            <h1
              id="hero-title"
              className="mt-5 font-serif text-[clamp(3rem,6vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.035em] text-pale"
            >
              Tek sunucudan
              <br />
              <span className="font-accent font-normal tracking-normal text-rose">milyonlarca</span>
              <br />
              kullanıcıya.
            </h1>
          </div>

          <aside className="col-span-12 flex flex-col border-rule xl:col-span-4 xl:border-l xl:pl-8">
            <p className="text-[1.05rem] leading-relaxed text-pale first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-[3.4rem] first-letter:leading-[0.85] first-letter:text-sea">
              Sistem tasarımına yeni başlayan biri için, bir IP adresinden consensus&apos;a kadar her konuyu
              sırayla anlatan bir rehber. Her konu bir senaryoyla açılır; örnekler, tuzaklar, sorular ve kabaca
              hesaplarla pekişir.
            </p>
            <figure className="mt-8 border-t border-rule pt-5">
              <blockquote className="font-accent text-[1.2rem] leading-snug text-muted">
                <span className="text-pale">Huginn</span>, İskandinav mitolojisinde Odin&apos;in düşünceyi temsil
                eden kuzgunu. Muninn&apos;in kardeşi; her gün dünyayı dolaşır ve gördüklerini anlatır.
              </blockquote>
            </figure>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 xl:mt-auto xl:pt-8">
              {ilk && (
                <Link
                  href={dersAdresi(ilk.asama.slug, ilk.ders.slug)}
                  className="border-b-2 border-signal pb-1 font-mono text-[12px] tracking-[0.16em] text-pale uppercase hover:text-signal"
                >
                  {ilk.no}&apos;den başla →
                </Link>
              )}
              <Link
                href="/yol-haritasi/"
                className="border-b-2 border-rule pb-1 font-mono text-[12px] tracking-[0.16em] text-muted uppercase hover:border-signal hover:text-pale"
              >
                Yol haritası →
              </Link>
              <span lang="en" className="font-accent text-[1.25rem] text-muted">
                Think it through.
              </span>
            </div>
          </aside>
        </div>

        <dl className="mt-14 grid grid-cols-4 border-y border-rule">
          {STATS.map((s, i) => (
            <div key={s.l} className={`py-5 ${i > 0 ? "border-l border-rule pl-6" : ""}`}>
              <dd className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-none text-pale tabular-nums">{s.n}</dd>
              <dt className="mt-2 font-mono text-[10.5px] tracking-[0.18em] text-muted uppercase">{s.l}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="how-title" className="mt-16">
        <h2 id="how-title" className="font-mono text-[11px] tracking-[0.2em] text-signal uppercase">
          02 — Her derste
        </h2>
        <ol className="mt-6 grid grid-cols-2 border-t border-rule xl:grid-cols-4">
          {HOW.map((h, i) => (
            <li
              key={h.t}
              className={`pt-5 pr-6 pb-2 ${i % 2 === 1 ? "border-l border-rule pl-6" : ""} ${i > 0 ? "xl:border-l xl:border-rule xl:pl-6" : ""}`}
            >
              <div className="font-mono text-[11px] text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-3 font-serif text-2xl text-pale">{h.t}</div>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{h.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="stages-title" className="mt-20">
        <div className="flex items-baseline gap-4 border-b border-rule pb-4">
          <span className="font-serif text-4xl text-signal">9</span>
          <div>
            <h2 id="stages-title" className="font-serif text-3xl text-pale">
              <Link href="/yol-haritasi/" className="hover:text-signal">Aşamalar</Link>
            </h2>
            <div lang="en" className="font-mono text-[11px] tracking-[0.16em] text-muted">
              {(["junior", "mid", "senior"] as const).map((s) => `${sayilar[s]} ${SEVIYE_ADI[s].toUpperCase()}`).join(" · ")}
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {ASAMALAR.map((a, i) => {
            const ready = a.dersler.filter((d) => written.has(`${a.slug}/${d.slug}`));
            const live = ready.length > 0;
            const inner = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <span className={`font-mono text-3xl ${live ? "text-signal" : "text-rule"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase ${
                      live ? "border-signal/60 text-signal" : "border-rule text-muted"
                    }`}
                  >
                    {live ? `${ready.length} / ${a.dersler.length} hazır` : "yakında"}
                  </span>
                </div>
                <div className={`mt-4 font-serif text-xl leading-snug ${live ? "text-pale" : "text-muted"}`}>{a.baslik}</div>
                <div className="mt-1 text-[13px] leading-relaxed text-muted">{a.ozet}</div>
              </>
            );
            return live ? (
              <Link
                key={a.slug}
                href={dersAdresi(a.slug, ready[0].slug)}
                className="group rounded-lg border border-rule bg-raised p-5 transition-colors hover:border-signal"
              >
                {inner}
              </Link>
            ) : (
              <div key={a.slug} className="rounded-lg border border-dashed border-rule/80 p-5">
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      {/* Only the home page has a footer: on lesson pages it covered the
          bottom of the fixed stage menu. */}
      <footer className="mt-20 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-rule pt-8">
        <div className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
          Her ders bir senaryoyla açılır · Her karar bir hesapla tartılır
        </div>
        <div lang="en" className="font-accent text-[17px] text-pale">
          Think it through.{" "}
          <span className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            ·{" "}
            <a href="https://lxppyter.github.io/" className="underline decoration-rule-strong underline-offset-4 hover:text-signal">
              lxppyter
            </a>
          </span>
        </div>
        <ReportError />
      </footer>
    </div>
  );
}
