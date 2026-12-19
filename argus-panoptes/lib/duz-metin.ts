/** Inline Markdown to plain text, for places that cannot render it (cards, meta tags). */
export function duzMetin(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
}
