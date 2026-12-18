// Runs a hands-on project's tasks for real on this machine's Docker, exactly
// as the reader types them, and saves every step's output to
// generated/projects/<project>.json. The project pages show those outputs,
// so nothing a reader sees on a task page is typed by hand.
//
// Usage: npm run projects -- <project> [--keep]
//   --keep   leave the containers running afterwards, to look around
//
// Each block of projects/<project>/tasks.ps1 (markers: scripts/projects-lib.mjs)
// runs in Windows PowerShell, in a copy of the project folder under the
// system temp folder, with a fresh .env of random passwords. The runner uses
// its own compose project name (muninn-<project>) and the ports in
// compose.runner.yaml, so a reader's own copy of the project is never touched.
// Passwords are masked in everything saved; the run fails if one slips through.

import { spawn, spawnSync, execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, openSync, closeSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomBytes } from "node:crypto";
import { pathToFileURL } from "node:url";
import { parseTasks, checkResult, maskSecrets, runnerEnv, preflight, readerView, withSecrets } from "./projects-lib.mjs";

const ROOT = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const BOM = "﻿";
// The block's result is its last command's, cmdlet or native program alike:
// $? is false after a failed cmdlet too, which leaves $LASTEXITCODE untouched.
const EPILOGUE = "if ($?) { exit 0 } elseif ($LASTEXITCODE) { exit $LASTEXITCODE } else { exit 1 }\n";
const PRELUDE = "[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)\n$OutputEncoding = [Text.UTF8Encoding]::new($false)\n$ErrorActionPreference = 'Continue'\n";

const PS_ARGS = ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File"];

// A block becomes a .ps1 file; stdout and stderr go to one output file, so their order is kept.
function prepare(command) {
  const dir = join(tmpdir(), "muninn-blocks");
  mkdirSync(dir, { recursive: true });
  const id = randomBytes(6).toString("hex");
  const script = join(dir, `${id}.ps1`);
  const outFile = join(dir, `${id}.out`);
  writeFileSync(script, BOM + PRELUDE + command + "\n" + EPILOGUE, "utf8");
  return { script, outFile, fd: openSync(outFile, "w") };
}

function finish({ script, outFile }, status) {
  const output = readFileSync(outFile, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trimEnd();
  rmSync(script, { force: true });
  rmSync(outFile, { force: true });
  return { output, exitCode: status ?? 1 };
}

/** Runs one block in Windows PowerShell and waits for it. */
export function runBlock(command, cwd, env) {
  const b = prepare(command);
  let status;
  try {
    status = spawnSync("powershell.exe", [...PS_ARGS, b.script], {
      cwd,
      env: { ...process.env, ...env },
      stdio: ["ignore", b.fd, b.fd],
      windowsHide: true,
    }).status;
  } finally {
    closeSync(b.fd);
  }
  return finish(b, status);
}

/** Starts one block in Windows PowerShell, like a second terminal window. */
export function runBlockAsync(command, cwd, env) {
  const b = prepare(command);
  return new Promise((resolve) => {
    const child = spawn("powershell.exe", [...PS_ARGS, b.script], {
      cwd,
      env: { ...process.env, ...env },
      stdio: ["ignore", b.fd, b.fd],
      windowsHide: true,
    });
    child.on("close", (status) => {
      closeSync(b.fd);
      resolve(finish(b, status));
    });
  });
}

/** Waits for background steps; rejects naming the steps still running after timeoutMs. */
export async function waitAll(entries, timeoutMs) {
  const pending = new Set(entries.map((e) => e.step.id));
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Arka plan adımı bitmedi: ${[...pending].join(", ")}`)), timeoutMs);
  });
  try {
    return await Promise.race([
      Promise.all(entries.map(async (e) => {
        const result = await e.promise;
        pending.delete(e.step.id);
        return { step: e.step, result };
      })),
      timeout,
    ]);
  } finally {
    clearTimeout(timer);
  }
}

const BACKGROUND_HEAD_START_MS = 3000;
const BACKGROUND_TIMEOUT_MS = 10 * 60 * 1000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function compose(args, cwd, env) {
  return runBlock(`docker compose ${args}`, cwd, env);
}

async function main() {
  const args = process.argv.slice(2);
  const project = args.find((a) => !a.startsWith("--"));
  const keep = args.includes("--keep");
  if (!project) {
    console.error("Kullanım: npm run projects -- <proje> [--keep]");
    process.exit(2);
  }
  const src = join(ROOT, "projects", project);
  if (!existsSync(join(src, "tasks.ps1"))) {
    console.error(`projects/${project}/tasks.ps1 yok.`);
    process.exit(2);
  }

  try {
    preflight((cmd, opts) => execSync(cmd, { stdio: "ignore", ...opts }));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }

  const steps = parseTasks(readFileSync(join(src, "tasks.ps1"), "utf8"));
  const work = join(tmpdir(), "muninn-projects", project);
  rmSync(work, { recursive: true, force: true });
  cpSync(src, work, { recursive: true, filter: (p) => !p.endsWith("tasks.ps1") });

  // The reader copies .env.example to .env in the Kurulum task; in the runner's
  // copy that file holds this run's random passwords instead of the placeholders.
  const secrets = [randomBytes(12).toString("hex"), randomBytes(12).toString("hex")];
  const example = join(work, ".env.example");
  if (existsSync(example)) writeFileSync(example, withSecrets(readFileSync(example, "utf8"), secrets));
  const env = runnerEnv(project, secrets);

  compose("down -v --remove-orphans", work, env);
  // Pull first, so a missing image's download progress never lands in a saved output.
  const pull = compose("--profile '*' pull --quiet", work, env);
  if (pull.exitCode !== 0) {
    console.error(`İmajlar çekilemedi:\n${maskSecrets(pull.output, secrets)}`);
    process.exit(1);
  }
  const saved = {};
  let failure = null;
  let background = [];
  const clean = (raw) => ({ output: readerView(maskSecrets(raw.output, secrets), project), exitCode: raw.exitCode });
  const record = (step, result, label = step.id) => {
    failure = checkResult(step, result);
    if (failure) {
      console.log(`${label} ... HATA`);
      console.error(`\n${failure}\n--- komut ---\n${step.command}\n--- çıktı ---\n${result.output}`);
      return false;
    }
    console.log(`${label} ... tamam`);
    saved[step.id] = { kind: step.kind, command: step.command, background: step.background || undefined, ...result };
    return true;
  };
  // A task's background steps are checked when the task ends.
  const collect = async () => {
    if (!background.length) return true;
    const done = await waitAll(background, BACKGROUND_TIMEOUT_MS);
    background = [];
    return done.every(({ step, result }) => record(step, clean(result), `${step.id} (arka plan)`));
  };
  try {
    for (const [i, step] of steps.entries()) {
      if (step.background) {
        console.log(`${step.id} ... arka planda başladı`);
        background.push({ step, promise: runBlockAsync(step.command, work, env) });
        await sleep(BACKGROUND_HEAD_START_MS);
      } else if (!record(step, clean(runBlock(step.command, work, env)))) break;
      const taskEnds = steps[i + 1]?.task !== step.task;
      if (taskEnds && !(await collect())) break;
    }
  } catch (e) {
    failure = e.message;
    console.error(`\n${failure}`);
  } finally {
    if (!keep || failure) compose("down -v --remove-orphans", work, env);
  }
  if (failure) process.exit(1);

  const json = JSON.stringify({ project, ranAt: new Date().toISOString(), steps: saved }, null, 2) + "\n";
  for (const s of secrets) {
    if (json.includes(s)) {
      console.error("Kaydedilecek çıktıda parola kaldı; dosya yazılmadı.");
      process.exit(1);
    }
  }
  mkdirSync(join(ROOT, "generated", "projects"), { recursive: true });
  writeFileSync(join(ROOT, "generated", "projects", `${project}.json`), json);
  console.log(`\n${Object.keys(saved).length} adım kaydedildi: generated/projects/${project}.json`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
