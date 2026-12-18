import Link from "next/link";
import { ASAMALAR, dersAdresi, dersBul, komsular, type DersKonumu } from "@/lib/mufredat";
import { dersSayfalari } from "@/lib/sayfalar";
import { SeviyeRozeti } from "./seviye-rozeti";
import { OkunduIsareti } from "./yol-haritasi";

/** Title block at the top of every lesson page. */
export function Baslik({ ders, lead }: { ders: string; lead?: string }) {
  const k = dersBul(ders);
  if (!k) throw new Error(`Bilinmeyen ders: ${ders}`);
  const asamaNo = ASAMALAR.indexOf(k.asama) + 1;
  return (
    <header className="not-prose mb-12 border-b border-rule pb-10">
      <OkunduIsareti ders={ders} />
      <div data-pagefind-ignore className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
        Aşama {asamaNo} · {k.asama.baslik} <span className="text-signal">/</span> Ders {k.no}
      </div>
      <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-pale md:text-6xl">
        <span className="text-rose">{k.no}</span> {k.ders.baslik}
      </h1>
      {lead && <p className="mt-6 max-w-2xl text-[1.12rem] leading-relaxed text-prose">{lead}</p>}
      <div data-pagefind-ignore className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase">
        <SeviyeRozeti seviye={k.ders.seviye} />
        <Link
          href={`/yol-haritasi/#${k.asama.slug}`}
          title="Bu dersin yol haritasındaki yeri"
          className="rounded border border-rule px-3 py-1.5 text-muted hover:border-signal hover:text-pale"
        >
          <span className="text-signal">↳</span> Aşama {asamaNo}/{ASAMALAR.length} ·{" "}
          <span className="tracking-normal normal-case">{k.asama.baslik}</span>
        </Link>
      </div>
    </header>
  );
}

/** Previous / next links at the bottom of a lesson; unwritten lessons show as "yakında". */
export function Gezinti({ ders }: { ders: string }) {
  const { onceki, sonraki } = komsular(ders);
  const written = new Set(dersSayfalari());
  const card = (k: DersKonumu | undefined, dir: "←" | "→") => {
    if (!k) return <div />;
    const label = dir === "←" ? "← Önceki" : "Sonraki →";
    return written.has(`${k.asama.slug}/${k.ders.slug}`) ? (
      <Link href={dersAdresi(k.asama.slug, k.ders.slug)} className="block rounded-lg border border-rule bg-raised p-4 no-underline hover:border-signal">
        <div className="font-mono text-[10.5px] tracking-[0.16em] text-muted uppercase">{label}</div>
        <div className="mt-1 font-serif text-lg text-pale">
          {k.no} {k.ders.baslik}
        </div>
      </Link>
    ) : (
      <div className="rounded-lg border border-dashed border-rule p-4">
        <div className="font-mono text-[10.5px] tracking-[0.16em] text-muted uppercase">{label} · yakında</div>
        <div className="mt-1 font-serif text-lg text-muted">
          {k.no} {k.ders.baslik}
        </div>
      </div>
    );
  };
  return (
    <nav data-pagefind-ignore className="not-prose mt-20 grid gap-3 border-t border-rule pt-8 sm:grid-cols-2">
      {card(onceki, "←")}
      <div className="sm:text-right">{card(sonraki, "→")}</div>
    </nav>
  );
}
