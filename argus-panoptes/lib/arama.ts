import { katla } from "./katla.ts";

/** The folded text that a topic is searched in. */
export function aramaMetni(t: { title: string; summary: string; category: string; aliases: string[] }): string {
  return katla([t.title, t.summary, t.category, ...t.aliases].join(" "));
}

/** True when every word of the query occurs in the text. */
export function uyar(text: string, query: string): boolean {
  return katla(query).split(" ").filter(Boolean).every((w) => text.includes(w));
}
