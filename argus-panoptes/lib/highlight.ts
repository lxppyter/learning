import { createHighlighter, type ThemeRegistration } from "shiki";
import { LANGS } from "@/lib/content";

// Syntax colours from Sanzo Wada's combination No. 238 (Ochraceous Salmon,
// Cotinga Purple, Warm Gray), lightened or dimmed for a dark ground.
const argus: ThemeRegistration = {
  name: "argus",
  type: "dark",
  colors: { "editor.background": "#00000000", "editor.foreground": "#e8e3df" },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#a3a59b", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.operator.new", "keyword.control"], settings: { foreground: "#e3b48f" } },
    { scope: ["string", "string.quoted", "punctuation.definition.string"], settings: { foreground: "#c9cbb8" } },
    { scope: ["constant.numeric", "constant.language", "constant.character"], settings: { foreground: "#e0a8cf" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call entity.name.function"], settings: { foreground: "#f0cfae" } },
    { scope: ["entity.name.type", "entity.name.class", "support.type", "support.class", "storage.type.primitive", "entity.name.type.struct"], settings: { foreground: "#e7b7d9" } },
    { scope: ["variable.parameter"], settings: { foreground: "#e8e3df", fontStyle: "italic" } },
    { scope: ["keyword.operator", "punctuation"], settings: { foreground: "#b9bbb2" } },
    { scope: ["entity.name.tag", "meta.attribute", "entity.other.attribute-name", "meta.macro", "entity.name.function.macro"], settings: { foreground: "#e0a8cf" } },
  ],
};

let highlighter: ReturnType<typeof createHighlighter> | undefined;

/** Highlights code at build time, so the page ships plain HTML and no highlighter. */
export async function highlight(code: string, lang: string): Promise<string> {
  highlighter ??= createHighlighter({ themes: [argus], langs: LANGS.map((l) => l.shiki) });
  const spaces = code.trimEnd().replace(/^\t+/gm, (tabs) => "    ".repeat(tabs.length));
  const indents = spaces.split("\n").map((l) => l.length - l.trimStart().length);
  return (await highlighter).codeToHtml(spaces, {
    lang,
    theme: "argus",
    transformers: [
      {
        // Each line becomes a block that knows its own indent, so a line that is
        // too long wraps under its own start and no horizontal scrollbar appears.
        line(node, n) {
          node.properties.style = `--indent:${indents[n - 1] ?? 0}ch`;
        },
        code(node) {
          node.children = node.children.filter((c) => c.type !== "text");
        },
      },
    ],
  });
}
