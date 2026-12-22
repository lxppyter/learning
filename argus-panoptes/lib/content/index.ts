import { duzMetin } from "../duz-metin";
import generated from "./topics.generated.json";
import type { Topic, TopicCard } from "./types";

export * from "./meta";

export const topics = generated as Topic[];

export function topicById(id: string): Topic | undefined {
  return topics.find((t) => t.id === id);
}

export function cards(): TopicCard[] {
  return topics.map(({ id, title, summary, category, level, aliases, complexity }) => ({ id, title, summary: duzMetin(summary), category, level, aliases, complexity }));
}

/** The topics before and after this one in learning order. */
export function neighbours(id: string): { prev?: Topic; next?: Topic } {
  const i = topics.findIndex((t) => t.id === id);
  return { prev: topics[i - 1], next: topics[i + 1] };
}
