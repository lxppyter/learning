import type { Metadata } from "next";
import Link from "next/link";
import { Guide } from "@/components/guide";
import { cards } from "@/lib/content";
import { REHBER, sonucMu } from "@/lib/rehber";

export const metadata: Metadata = {
  title: "Hangi yöntem?",
  description: "Bir problemi birkaç soruyla uygun data structure, algorithm ya da pattern'a bağlayan rehber.",
};

export default function GuidePage() {
  const used = new Set(Object.values(REHBER).flatMap((n) => (sonucMu(n) ? n.konular : [])));
  const topics = Object.fromEntries(cards().filter((c) => used.has(c.id)).map((c) => [c.id, { title: c.title, summary: c.summary }]));
  return (
    <div className="mx-auto max-w-6xl xl:max-w-[92rem] px-5 xl:px-8 pt-12">
      <header className="mb-12 max-w-3xl">
        <h1 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">Hangi yöntem?</h1>
        <p className="mt-5 font-serif text-lg leading-relaxed text-muted-foreground">
          Elindeki problemi düşün ve soruları cevapla; sonunda denenecek yöntemi ve nedenini göreceksin. Nereden başlayacağını
          bilmiyorsan önce{" "}
          <Link href="/topics/base-problem-solving/" className="text-salmon underline underline-offset-4">
            Problem solving
          </Link>{" "}
          konusunu oku.
        </p>
      </header>
      <Guide topics={topics} />
    </div>
  );
}
