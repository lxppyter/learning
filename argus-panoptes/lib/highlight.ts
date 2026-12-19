import { createHighlighter, type ThemeRegistration } from "shiki";
import { LANGS } from "@/lib/content";

// Syntax colours from Sanzo Wada's combination No. 238 (Ochraceous Salmon,
// Cotinga Purple, Warm Gray), lightened or dimmed for a dark ground.
const argus: ThemeRegistration = {
  name: "argus",
  type: "dark",
  colors: { "editor.background": "#00000000", "editor.foreground": "#e9dfdb" },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#7d7f77", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.operator.new", "keyword.control"], settings: { foreground: "#d8a37b" } },
    { scope: ["string", "string.quoted", "punctuation.definition.string"], settings: { foreground: "#b8baa9" } },
    { scope: ["constant.numeric", "constant.language", "constant.character"], settings: { foreground: "#d995c4" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call entity.name.function"], settings: { foreground: "#f0cfae" } },
    { scope: ["entity.name.type", "entity.name.class", "support.type", "support.class", "storage.type.primitive", "entity.name.type.struct"], settings: { foreground: "#e7b7d9" } },
    { scope: ["variable.parameter"], settings: { foreground: "#e9dfdb", fontStyle: "italic" } },
    { scope: ["keyword.operator", "punctuation"], settings: { foreground: "#a1a39a" } },
    { scope: ["entity.name.tag", "meta.attribute", "entity.other.attribute-name", "meta.macro", "entity.name.function.macro"], settings: { foreground: "#d995c4" } },
  ],
};

let highlighter: ReturnType<typeof createHighlighter> | undefined;

/** Highlights code at build time, so the page ships plain HTML and no highlighter. */
export async function highlight(code: string, lang: string): Promise<string> {
  highlighter ??= createHighlighter({ themes: [argus], langs: LANGS.map((l) => l.shiki) });
  return (await highlighter).codeToHtml(code, { lang, theme: "argus" });
}
