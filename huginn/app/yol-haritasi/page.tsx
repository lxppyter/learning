import { YolHaritasi, type HaritaAsamasi } from "@/components/yol-haritasi";
import { ASAMALAR, dersAdresi, tumDersler } from "@/lib/mufredat";
import { dersSayfalari } from "@/lib/sayfalar";

export const metadata = {
  title: "Yol haritası",
  description:
    "Huginn'deki bütün dersler, öğrenme sırasıyla dokuz aşamada: temellerden ağa, ölçeklemeden veri katmanına, dağıtık sistemlerden en zor tasarım problemlerine.",
};

export default function YolHaritasiSayfasi() {
  const yazilan = new Set(dersSayfalari());
  const numara = new Map(tumDersler().map((k) => [k.ders.slug, k.no]));
  const asamalar: HaritaAsamasi[] = ASAMALAR.map((a) => ({
    slug: a.slug,
    baslik: a.baslik,
    ozet: a.ozet,
    dersler: a.dersler.map((d) => ({
      slug: d.slug,
      no: numara.get(d.slug)!,
      baslik: d.baslik,
      href: dersAdresi(a.slug, d.slug),
      seviye: d.seviye,
      yazildi: yazilan.has(`${a.slug}/${d.slug}`),
    })),
  }));
  const toplam = asamalar.reduce((n, a) => n + a.dersler.length, 0);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 xl:px-12">
      <div className="font-mono text-[11px] tracking-[0.2em] text-signal uppercase">Yol haritası</div>
      <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-pale md:text-6xl">
        Nereden başlamalı, <span className="font-accent text-muted">sırada ne var?</span>
      </h1>
      <p className="mt-6 max-w-2xl text-[1.08rem] leading-relaxed text-prose">
        Huginn {toplam} dersi {asamalar.length} aşamaya dizer: her aşama öncekilerin üstüne kurulur. İlk aşamalar
        dili ve temel parçaları, ortadakiler yapı taşlarını ve ilk tasarım problemlerini, son aşamalar dağıtık
        sistemleri ve en zor problemleri işler. Dersleri sırayla okuyabilir ya da yalnızca ihtiyacın olanı
        seçebilirsin.
      </p>
      <nav aria-label="Aşamalar" className="mt-8 flex flex-wrap gap-2">
        {asamalar.map((a, i) => (
          <a
            key={a.slug}
            href={`#${a.slug}`}
            className="rounded border border-rule px-2.5 py-1 text-[12.5px] text-muted hover:border-signal hover:text-pale"
          >
            <span className="font-mono text-signal">{String(i + 1).padStart(2, "0")}</span> {a.baslik}
          </a>
        ))}
      </nav>
      <YolHaritasi asamalar={asamalar} />
    </div>
  );
}
