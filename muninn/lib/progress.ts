// Progress kept only in this browser (localStorage). Lesson pages add
// themselves to the lesson store; the roadmap reads the list and lets the
// reader tick or untick a lesson by hand. Project tasks use a store of their
// own, so ticking a task never marks a lesson as read.

export function parseProgress(raw: string): Set<string> {
  try {
    const v = JSON.parse(raw);
    return new Set(Array.isArray(v) ? v.filter((x) => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

export interface ProgressStore {
  /** The stored list as raw text, for useSyncExternalStore. */
  snapshot(): string;
  read(): Set<string>;
  mark(id: string, done?: boolean): void;
  clear(): void;
  /** Calls `fn` when the list changes, in this tab or another one. */
  on(fn: () => void): () => void;
}

export function createProgressStore(key: string, event: string): ProgressStore {
  const snapshot = () => {
    try {
      return localStorage.getItem(key) ?? "[]";
    } catch {
      return "[]";
    }
  };
  const read = () => parseProgress(snapshot());
  const write = (s: Set<string>) => {
    try {
      localStorage.setItem(key, JSON.stringify([...s]));
      window.dispatchEvent(new Event(event));
    } catch {}
  };
  return {
    snapshot,
    read,
    mark(id, done = true) {
      const s = read();
      if (done === s.has(id)) return;
      if (done) s.add(id);
      else s.delete(id);
      write(s);
    },
    clear: () => write(new Set()),
    on(fn) {
      const storage = (e: Event) => (e as StorageEvent).key === key && fn();
      window.addEventListener(event, fn);
      window.addEventListener("storage", storage);
      return () => {
        window.removeEventListener(event, fn);
        window.removeEventListener("storage", storage);
      };
    },
  };
}

const lessons = createProgressStore("muninn-okunan", "muninn-progress");

export const progressSnapshot = lessons.snapshot;
export const readProgress = lessons.read;
export const markRead = lessons.mark;
export const clearProgress = lessons.clear;
export const onProgress = lessons.on;

/** Ticked project tasks, as "<project>/<task>". */
export const taskProgress = createProgressStore("muninn-projeler", "muninn-projeler-progress");
