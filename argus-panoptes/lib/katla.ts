// Folds Turkish text for search: "Ağaç", "AGAC" and "agac" all become "agac".
const MAP: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };

export function katla(s: string): string {
  return s
    .toLocaleLowerCase("tr")
    .replace(/[çğıöşüâîû]/g, (c) => MAP[c] ?? c)
    .replace(/[^a-z0-9*+#]+/g, " ")
    .trim();
}
