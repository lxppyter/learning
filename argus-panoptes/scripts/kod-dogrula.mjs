// Runs every solution and reports which ones fail. Each solution checks its own
// results (assert / panic), so "it ran" means "it gave the right answers".
//   TypeScript: the local Node (it runs .ts files directly)
//   Python, Go, Rust: the official Docker images, nothing installed on this computer
// Usage: npm run kod:dogrula [-- <konu-id> ...]
import { execFile } from "node:child_process";
import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "./icerik.mjs";

// Runs a command and never throws: the caller looks at the exit code.
const run = (cmd, args) =>
  new Promise((resolve) => {
    const env = { ...process.env, MSYS_NO_PATHCONV: "1" };
    execFile(cmd, args, { encoding: "utf8", env, maxBuffer: 64 * 1024 * 1024 }, (err, stdout, stderr) =>
      resolve({ code: err ? (err.code ?? 1) : 0, stdout, stderr }),
    );
  });

const only = process.argv.slice(2);
const ids = readdirSync(ROOT, { withFileTypes: true })
  .filter((d) => d.isDirectory() && (!only.length || only.includes(d.name)))
  .map((d) => d.name)
  .sort();

const failures = [];

// TypeScript: a strict type check of all files, and each file run with Node.
async function typeCheck() {
  const files = ids.map((id) => join(ROOT, id, "cozum.ts")).filter((f) => existsSync(f));
  const tsc = await run(process.execPath, [
    join(import.meta.dirname, "..", "node_modules", "typescript", "bin", "tsc"), "--noEmit", "--strict", "--target", "es2023",
    "--module", "nodenext", "--erasableSyntaxOnly", "--types", "node", "--skipLibCheck", ...files,
  ]);
  return tsc.code === 0 ? "" : tsc.stdout.trim();
}

async function runTypeScript() {
  for (const id of ids) {
    const file = join(ROOT, id, "cozum.ts");
    if (!existsSync(file)) continue;
    const r = await run(process.execPath, ["--no-warnings", file]);
    if (r.code !== 0) failures.push(`ts      ${id}\n${(r.stderr || r.stdout).trim().split("\n").slice(-4).join("\n")}`);
  }
}

// Python, Go and Rust in one container each; the loop prints "FAIL <id>" and the error,
// and "DONE" at the end, so a container that dies early is not mistaken for success.
const RUNNERS = {
  python: ["python:3.13-slim", "cozum.py", 'python "$f"'],
  go: ["golang:1.24-alpine", "cozum.go", 'go run "$f"'],
  rust: ["rust:1-slim", "cozum.rs", 'rustc -O --edition 2021 -o /tmp/b "$f" 2>&1 && /tmp/b'],
};
async function runInDocker([lang, [image, file, cmd]]) {
  const script = `for id in ${ids.join(" ")}; do f=/k/$id/${file}; [ -f "$f" ] || continue; out=$( (${cmd}) 2>&1 ) || { echo "FAIL $id"; echo "$out" | tail -n 4; }; done; echo DONE`;
  const r = await run("docker", ["run", "--rm", "-v", `${ROOT}:/k:ro`, image, "sh", "-c", script]);
  if (r.code !== 0 || !r.stdout.trimEnd().endsWith("DONE")) throw new Error(`${lang}: container failed\n${r.stderr}`);
  for (const block of r.stdout.replace(/DONE\s*$/, "").split(/^(?=FAIL )/m).filter((b) => b.startsWith("FAIL "))) {
    failures.push(`${lang.padEnd(7)} ${block.slice(5).trim()}`);
  }
}

// The languages do not depend on each other, so they run at the same time.
const [typeErrors] = await Promise.all([typeCheck(), runTypeScript(), ...Object.entries(RUNNERS).map(runInDocker)]);

const total = ids.length * 4;
console.log(`${total - failures.length}/${total} çözüm doğru çalıştı`);
console.log(typeErrors ? `TypeScript tip denetimi: HATA\n${typeErrors}` : "TypeScript tip denetimi: temiz");
if (failures.length) console.log("\n" + failures.join("\n\n"));
if (failures.length || typeErrors) process.exit(1);
