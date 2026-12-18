import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

/** "temeller/dns" for every app/(dersler)/<stage>/<lesson>/page.mdx on disk. Build time only. */
export function dersSayfalari(): string[] {
  const root = join(process.cwd(), "app", "(dersler)");
  if (!existsSync(root)) return [];
  const dirs = (d: string) => readdirSync(d).filter((n) => statSync(join(d, n)).isDirectory());
  return dirs(root).flatMap((a) =>
    dirs(join(root, a))
      .filter((s) => existsSync(join(root, a, s, "page.mdx")))
      .map((s) => `${a}/${s}`),
  );
}
