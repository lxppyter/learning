// Title search over the curriculum. Runs in the browser on every keystroke,
// so it is small and has no dependencies. Full-text search over the lesson
// pages is done by Pagefind (see components/arama.tsx).
import { tumDersler, dersAdresi, type Seviye } from "./mufredat.ts";

export interface BaslikSonucu {
  no: string; // "2.8"
  baslik: string;
  yer: string; // "Aşama 2 · Ağ ve API"
  adres: string;
  seviye: Seviye;
  puan: number;
}

// Lower-case with Turkish rules (İ→i, I→ı), then drop the Turkish letters to
// their ASCII base, so "sifreleme", "şifreleme" and "ŞİFRELEME" all match.
const KATLA: Record<string, string> = { ı: "i", ç: "c", ğ: "g", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
export function katla(s: string): string {
  return s.toLocaleLowerCase("tr").replace(/[ıçğöşüâîû]/g, (c) => KATLA[c]);
}

// Words: letters, digits and dots (lesson numbers like 2.8). A hyphenated or
// slashed term (pub/sub, LSM-Tree) also adds its parts.
function kelimeler(s: string): string[] {
  const out = new Set<string>();
  for (const w of katla(s).split(/[^a-z0-9.\-/]+/)) {
    if (!w) continue;
    out.add(w);
    if (/[-/]/.test(w)) for (const p of w.split(/[-/]/)) if (p) out.add(p);
  }
  return [...out];
}

// Damerau-Levenshtein distance with an early exit: we only care whether it is
// at most `max`, so a row whose minimum passes `max` stops the loop.
function yakin(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur.push(v);
      rowMin = Math.min(rowMin, v);
    }
    if (rowMin > max) return false;
    prev2 = prev;
    prev = cur;
  }
  return prev[b.length] <= max;
}

// Titles keep English terms (the site's term rule); a Turkish reader may search
// with the Turkish word instead. Each English title word brings these along,
// weighted below the title itself, so the English word still ranks first.
const KARSILIK: Record<string, string> = {
  cache: "önbellek",
  "load balancer": "yük dengeleyici",
  "reverse proxy": "ters vekil",
  proxy: "vekil sunucu",
  sharding: "parçalama bölme",
  partitioning: "bölümleme bölme",
  replikasyon: "çoğaltma kopya",
  replication: "çoğaltma kopya",
  consistent: "tutarlı",
  consensus: "uzlaşı oylama",
  "rate limiter": "hız sınırlayıcı istek sınırı",
  "message queue": "mesaj kuyruğu",
  "message broker": "mesaj aracısı",
  failover: "yedeğe geçiş",
  heartbeat: "kalp atışı",
  "circuit breaker": "devre kesici sigorta",
  retry: "yeniden deneme",
  timeout: "zaman aşımı",
  "event sourcing": "olay kaydı",
  eviction: "çıkarma",
  invalidation: "geçersiz kılma",
  throughput: "işlem hacmi",
  "web crawler": "tarayıcı örümcek",
  "key-value store": "anahtar değer deposu",
  "news feed": "akış zaman tüneli",
  "error budget": "hata bütçesi",
  postmortem: "olay sonrası değerlendirme",
  "api gateway": "api geçidi",
  "service discovery": "servis keşfi",
};
function karsiliklar(baslik: string): string {
  const b = katla(baslik);
  return Object.entries(KARSILIK)
    .filter(([en]) => b.includes(en))
    .map(([, tr]) => tr)
    .join(" ");
}

interface Alan {
  metin: string; // folded
  kelimeler: string[];
  agirlik: number;
}
interface Kayit {
  sonuc: Omit<BaslikSonucu, "puan">;
  anahtar: string; // "aşama/ders", to filter unwritten lessons
  alanlar: Alan[];
  sira: number;
}

let DIZIN: Kayit[] | null = null;
function dizin(): Kayit[] {
  if (DIZIN) return DIZIN;
  const alan = (metin: string, agirlik: number): Alan => ({ metin: katla(metin), kelimeler: kelimeler(metin), agirlik });
  DIZIN = tumDersler().map(({ asama, ders, no }, sira) => ({
    sonuc: {
      no,
      baslik: ders.baslik,
      yer: `Aşama ${no.split(".")[0]} · ${asama.baslik}`,
      adres: dersAdresi(asama.slug, ders.slug),
      seviye: ders.seviye,
    },
    anahtar: `${asama.slug}/${ders.slug}`,
    alanlar: [alan(ders.baslik, 6), alan(karsiliklar(ders.baslik), 4), alan(asama.baslik, 2), alan(asama.ozet, 1)],
    sira,
  }));
  return DIZIN;
}

// Score of one query word against one lesson; 0 means "does not match".
function kelimePuani(t: string, k: Kayit): number {
  // Lesson numbers: "2.8" exact, "2." or "2" as a stage prefix.
  if (k.sonuc.no === t) return 100;
  if (/^\d+\.?\d*$/.test(t)) return k.sonuc.no.startsWith(t.endsWith(".") ? t : t + ".") || k.sonuc.no.startsWith(t) ? 30 : 0;
  let best = 0;
  for (const a of k.alanlar) {
    for (const w of a.kelimeler) {
      let s = 0;
      if (w === t) s = 10;
      else if (w.startsWith(t)) s = 7;
      else if (t.length >= 4 && yakin(t, w.slice(0, t.length), t.length >= 7 ? 2 : 1)) s = 3; // a typo in what was typed so far
      if (s) best = Math.max(best, s * a.agirlik);
    }
    if (!best && t.length >= 3 && a.metin.includes(t)) best = Math.max(best, 4 * a.agirlik); // inside a word
  }
  return best;
}

/**
 * Ranked title matches: every word of the query must match somewhere.
 * yazili: "aşama/ders" of the lessons that have a page; when given, only those are shown.
 */
export function basliklardaAra(sorgu: string, yazili?: Set<string>, limit = 8): BaslikSonucu[] {
  const kelime = katla(sorgu).split(/\s+/).filter(Boolean);
  if (!kelime.length) return [];
  const sonuc: (BaslikSonucu & { sira: number })[] = [];
  for (const k of dizin()) {
    if (yazili && !yazili.has(k.anahtar)) continue;
    let toplam = 0;
    for (const t of kelime) {
      const s = kelimePuani(t, k);
      if (!s) {
        toplam = 0;
        break;
      }
      toplam += s;
    }
    if (toplam) sonuc.push({ ...k.sonuc, puan: toplam, sira: k.sira });
  }
  sonuc.sort((a, b) => b.puan - a.puan || a.sira - b.sira);
  return sonuc.slice(0, limit).map((h) => ({ no: h.no, baslik: h.baslik, yer: h.yer, adres: h.adres, seviye: h.seviye, puan: h.puan }));
}
