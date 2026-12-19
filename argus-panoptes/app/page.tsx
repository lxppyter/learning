import { cards, topics } from "@/lib/content";
import { TopicBrowser } from "@/components/topic-browser";
import { LANGS } from "@/lib/content/meta";

export default function Home() {
  const langs = LANGS.map((l) => l.label);
  return (
    <div className="mx-auto max-w-6xl xl:max-w-[92rem] px-5 xl:px-8">
      <header className="pt-16 pb-14 sm:pt-24 sm:pb-20 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end border-b border-border mb-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-salmon mb-5">
            Türkçe <span lang="en">Data Structures &amp; Algorithms</span>
          </p>
          <h1 className="text-balance font-heading text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] max-w-3xl">
            O(n²)&apos;den <span className="whitespace-nowrap"><span className="text-salmon">O(log n)</span>&apos;e,</span>{" "}
            <span className="block">adım adım.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground font-serif">
            Her konu bir senaryoyla başlar, adım adım ilerler, tuzaklarını gösterir ve seni sorularla sınar. Kodu altı dilde
            okursun; hepsi aynı işi yapar ve hepsi çalıştırılarak doğrulanmıştır.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-10 gap-y-4 font-mono text-sm">
          <div>
            <dt className="text-muted-foreground text-xs">Konu</dt>
            <dd className="text-2xl text-foreground">{topics.length}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs">Dil</dt>
            <dd className="text-2xl text-foreground">{langs.length}</dd>
          </div>
          <div className="col-span-2 flex flex-wrap gap-1.5">
            {langs.map((l) => (
              <span key={l} className="rounded border border-border px-2 py-0.5 text-xs text-muted-foreground">
                {l}
              </span>
            ))}
          </div>
        </dl>
      </header>
      <div id="konular" className="scroll-mt-24">
        <TopicBrowser cards={cards()} />
      </div>
    </div>
  );
}
