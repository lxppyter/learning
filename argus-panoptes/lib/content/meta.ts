// Lists that client components need. Kept apart from index.ts so that importing
// them does not pull every topic's full text into the browser bundle.
import type { Category, CodeLang } from "./types";

export * from "./types";

export const CATEGORIES: { name: Category; plural: string; blurb: string }[] = [
  { name: "Veri yapısı", plural: "Veri yapıları", blurb: "Veriyi nasıl sakladığın, onunla neyi ne kadar hızlı yapabileceğini belirler." },
  { name: "Algoritma", plural: "Algoritmalar", blurb: "Sıralamak, aramak, gezmek, en kısa yolu bulmak: adım adım tarifler." },
  { name: "Kalıp", plural: "Kalıplar", blurb: "Mülakat sorularının çoğu bu birkaç düşünme biçiminden birine oturur." },
];

export const LANGS: { id: CodeLang; label: string; shiki: string }[] = [
  { id: "ts", label: "TypeScript", shiki: "typescript" },
  { id: "python", label: "Python", shiki: "python" },
  { id: "go", label: "Go", shiki: "go" },
  { id: "rust", label: "Rust", shiki: "rust" },
];
