export type Category = "Fundamental" | "Data structure" | "Algorithm" | "Pattern";
export type Level = "Junior" | "Mid" | "Senior";
export type CodeLang = "ts" | "python" | "go" | "rust" | "cpp" | "java";

export interface Practice {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  url: string;
}

/** One topic, built from icerik/<id>/ by scripts/icerik-topla.mjs. */
export interface Topic {
  id: string;
  title: string;
  /** One paragraph shown under the title and on the topic card. */
  summary: string;
  /** A short story that shows the problem the topic solves (Markdown). */
  scenario: string;
  /** The explanation itself (Markdown, "## " sections). */
  body: string;
  uses: string[];
  pros: string[];
  cons: string[];
  pitfalls: string[];
  selfCheck: { q: string; a: string }[];
  category: Category;
  level: Level;
  /** Other names the topic is searched by, mostly Turkish. */
  aliases: string[];
  complexity: { time: string; space: string };
  practice: Practice[];
  /** The same solution in six languages. */
  code: Record<CodeLang, string>;
}

/** What the home page needs for a card; keeps the full text out of its bundle. */
export type TopicCard = Pick<Topic, "id" | "title" | "summary" | "category" | "level" | "aliases" | "complexity">;
