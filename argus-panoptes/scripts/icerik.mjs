// Reads every topic under icerik/<id>/ and returns them in learning order.
// A topic is a folder with:
//   konu.md    the explanation (see parseTopic for its sections)
//   meta.json  category, level, search aliases, complexity and practice questions
//   cozum.ts, .py, .go, .rs, .cpp, .java  the same solution in six languages;
//              each is a small program that checks itself (see kod-dogrula.mjs)
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

export const ROOT = join(import.meta.dirname, "..", "icerik");
export const LANGS = { ts: "cozum.ts", python: "cozum.py", go: "cozum.go", rust: "cozum.rs", cpp: "cozum.cpp", java: "cozum.java" };
export const CATEGORIES = ["Fundamental", "Data structure", "Algorithm", "Pattern"];
export const LEVELS = ["Junior", "Mid", "Senior"];

// Sections with a fixed meaning; every other "## " section is part of the body.
const LISTS = { "Nerede kullanılır": "uses", "Artıları": "pros", "Eksileri": "cons", "Tuzaklar": "pitfalls" };
const SELF_CHECK = "Kendini sına";
const SCENARIO = "Senaryo";

function bullets(text) {
  return text
    .split(/\n(?=- )/)
    .map((s) => s.replace(/^- /, "").replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
}

/**
 * "# Title", a one-paragraph summary, "## Senaryo", body sections, then the
 * fixed sections (uses, pros, cons, pitfalls, self-check questions).
 */
export function parseTopic(md, id) {
  const text = md.replace(/\r\n/g, "\n").trim();
  const title = /^# (.+)$/m.exec(text)?.[1]?.trim();
  if (!title) throw new Error(`${id}: konu.md "# Başlık" ile başlamalı`);
  const afterTitle = text.slice(text.indexOf("\n") + 1).trim();
  const firstSection = afterTitle.search(/^## /m);
  const summary = (firstSection < 0 ? afterTitle : afterTitle.slice(0, firstSection)).trim().replace(/\s*\n\s*/g, " ");
  const out = { title, summary, scenario: "", body: "", uses: [], pros: [], cons: [], pitfalls: [], selfCheck: [] };
  const body = [];
  for (const part of afterTitle.slice(firstSection).split(/^(?=## )/m)) {
    const name = /^## (.+)$/m.exec(part)?.[1]?.trim();
    const content = part.slice(part.indexOf("\n") + 1).trim();
    if (name && name in LISTS) out[LISTS[name]] = bullets(content);
    else if (name === SCENARIO) out.scenario = content;
    else if (name === SELF_CHECK) {
      for (const q of content.split(/^(?=### )/m)) {
        const m = /^### (.+)\n([\s\S]+)$/.exec(q.trim());
        if (m) out.selfCheck.push({ q: m[1].trim(), a: m[2].trim() });
      }
    } else body.push(part.trim());
  }
  out.body = body.join("\n\n");
  return out;
}

function check(cond, msg) {
  if (!cond) throw new Error(msg);
}

/** All topics, validated. Throws on the first problem, so a broken topic fails the build. */
export function loadTopics() {
  const order = JSON.parse(readFileSync(join(ROOT, "sira.json"), "utf8"));
  const ids = CATEGORIES.flatMap((c) => order[c] ?? []);
  check(new Set(ids).size === ids.length, "sira.json: aynı konu iki kez geçiyor");
  const folders = readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  for (const f of folders) check(ids.includes(f), `icerik/${f}: sira.json içinde yok`);

  return ids.map((id) => {
    const dir = join(ROOT, id);
    for (const f of ["konu.md", "meta.json", ...Object.values(LANGS)]) check(existsSync(join(dir, f)), `${id}: ${f} eksik`);
    const meta = JSON.parse(readFileSync(join(dir, "meta.json"), "utf8"));
    const topic = parseTopic(readFileSync(join(dir, "konu.md"), "utf8"), id);
    check(CATEGORIES.includes(meta.category), `${id}: kategori hatalı`);
    check(order[meta.category]?.includes(id), `${id}: sira.json'da kendi kategorisinde değil`);
    check(LEVELS.includes(meta.level), `${id}: seviye hatalı`);
    check(meta.complexity?.time && meta.complexity?.space, `${id}: karmaşıklık eksik`);
    check(Array.isArray(meta.aliases) && meta.aliases.length > 0, `${id}: aliases (Türkçe arama kelimeleri) eksik`);
    check(topic.summary.length > 0, `${id}: özet eksik`);
    check(topic.scenario.length > 0, `${id}: senaryo eksik`);
    check(topic.pitfalls.length >= 2, `${id}: en az iki tuzak olmalı`);
    check(topic.selfCheck.length >= 2, `${id}: en az iki "Kendini sına" sorusu olmalı`);
    const code = Object.fromEntries(
      Object.entries(LANGS).map(([lang, f]) => [lang, readFileSync(join(dir, f), "utf8").replace(/\r\n/g, "\n").trimEnd()]),
    );
    return { id, ...topic, category: meta.category, level: meta.level, aliases: meta.aliases, complexity: meta.complexity, practice: meta.practice ?? [], code };
  });
}
