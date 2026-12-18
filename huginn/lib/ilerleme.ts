// Progress kept only in this browser (localStorage), as a list of lesson slugs.
// Lesson pages add themselves when opened; the roadmap lets the reader tick or
// untick a lesson by hand.

const ANAHTAR = "huginn-okunan";
const OLAY = "huginn-ilerleme";

export function ilerlemeyiCoz(raw: string): Set<string> {
  try {
    const v = JSON.parse(raw);
    return new Set(Array.isArray(v) ? v.filter((x) => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

/** The stored list as raw text, for useSyncExternalStore. */
export function ilerlemeAnligi(): string {
  try {
    return localStorage.getItem(ANAHTAR) ?? "[]";
  } catch {
    return "[]";
  }
}

export const okunanlar = () => ilerlemeyiCoz(ilerlemeAnligi());

function yaz(s: Set<string>) {
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify([...s]));
    window.dispatchEvent(new Event(OLAY));
  } catch {}
}

export function okunduIsaretle(slug: string, okundu = true): void {
  const s = okunanlar();
  if (okundu === s.has(slug)) return;
  if (okundu) s.add(slug);
  else s.delete(slug);
  yaz(s);
}

export const ilerlemeyiSil = () => yaz(new Set());

/** Calls `fn` when the list changes, in this tab or another one. */
export function ilerlemeyiDinle(fn: () => void): () => void {
  const storage = (e: Event) => (e as StorageEvent).key === ANAHTAR && fn();
  window.addEventListener(OLAY, fn);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener(OLAY, fn);
    window.removeEventListener("storage", storage);
  };
}

/** How many written lessons are read, and the first written one still to read (in `sira` order). */
export function ilerlemeOzeti(
  sira: string[],
  yazilan: Set<string>,
  okunan: Set<string>,
): { okunan: number; siradaki?: string } {
  const hazir = sira.filter((s) => yazilan.has(s));
  return {
    okunan: hazir.filter((s) => okunan.has(s)).length,
    siradaki: hazir.find((s) => !okunan.has(s)),
  };
}
