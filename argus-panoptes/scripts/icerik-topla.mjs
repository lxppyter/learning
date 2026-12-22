// Writes lib/content/topics.generated.json from icerik/. Runs before dev and build.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadTopics } from "./icerik.mjs";

const topics = loadTopics();
writeFileSync(join(import.meta.dirname, "..", "lib", "content", "topics.generated.json"), JSON.stringify(topics, null, 1) + "\n");
console.log(`icerik: ${topics.length} konu`);
