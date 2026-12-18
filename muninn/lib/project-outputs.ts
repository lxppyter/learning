// The real outputs of a project's tasks, saved by `npm run projects -- <project>`.
// Read at build time; a page that names a step with no saved output stops
// the build, so a task page can never show a made-up result. The file is read
// again whenever it changes, so a running dev server shows a fresh run.
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";

export interface ProjectStep {
  kind: "adim" | "kontrol";
  command: string;
  output: string;
  exitCode: number;
}

const cache = new Map<string, { mtime: number; steps: Record<string, ProjectStep> }>();

function load(project: string): Record<string, ProjectStep> {
  const file = join(process.cwd(), "generated", "projects", `${project}.json`);
  let mtime: number;
  try {
    mtime = statSync(file).mtimeMs;
  } catch {
    return {}; // never run yet: every step is reported missing
  }
  const hit = cache.get(file);
  if (hit && hit.mtime === mtime) return hit.steps;
  let steps: Record<string, ProjectStep>;
  try {
    steps = JSON.parse(readFileSync(file, "utf8")).steps;
  } catch (e) {
    throw new Error(`generated/projects/${project}.json okunamadı: ${(e as Error).message}`);
  }
  cache.set(file, { mtime, steps });
  return steps;
}

export function projectStep(project: string, id: string): ProjectStep {
  const step = load(project)[id];
  if (!step) throw new Error(`Proje çıktısı yok: ${project}/${id} — npm run projects -- ${project} çalıştır`);
  return step;
}
