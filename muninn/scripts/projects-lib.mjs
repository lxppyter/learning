// Pure helpers for scripts/run-projects.mjs: reading tasks.ps1 and judging
// each step's result. Nothing here touches Docker or the file system.
//
// tasks.ps1 markers, as PowerShell comments on their own line:
//   # @gorev <task-slug>                 starts a task; every block below belongs to it
//   # @adim <name> [arka] [hata]         a solution step (shown inside "Çözüm")
//   # @kontrol <name> [arka] [hata]      a check step (shown under "Kontrol et")
//   # @bekle <text>  |  # @bekle /<regex>/   expectation on the step above; repeatable
// A block is the lines after its marker up to the next marker. The step id is
// "<task-slug>/<name>". "hata" means the step must exit non-zero. "arka" runs
// the step in the background, like a second terminal window: the next steps
// start while it runs, and its result is checked when its task ends.

const MARKER = /^#\s*@(gorev|adim|kontrol|bekle)\b\s*(.*)$/;

export function parseTasks(text) {
  const steps = [];
  const ids = new Set();
  let task = null;
  let open = null; // the step still collecting command lines
  let last = null; // the latest step of the current task, for @bekle
  let lines = [];

  const close = () => {
    if (!open) return;
    const command = lines.join("\n").replace(/^(\s*\n)+/, "").trimEnd();
    if (!command) throw new Error(`Boş adım: ${open.id}`);
    open.command = command;
    open = null;
    lines = [];
  };

  for (const raw of text.replace(/\r\n/g, "\n").split("\n")) {
    const m = MARKER.exec(raw.trim());
    if (!m) {
      if (open) lines.push(raw);
      else if (raw.trim() && !raw.trim().startsWith("#")) throw new Error(`Hiçbir adıma ait olmayan satır: "${raw}"`);
      continue;
    }
    const [, kind, rest] = m;
    close();
    if (kind === "bekle") {
      if (!last) throw new Error(`@bekle bir adımın altında olmalı: "${raw}"`);
      const re = /^\/(.*)\/$/.exec(rest.trim());
      last.expect.push(re ? new RegExp(re[1]) : rest.trim());
      continue;
    }
    if (kind === "gorev") {
      task = rest.trim();
      last = null;
      continue;
    }
    if (!task) throw new Error(`Adım bir @gorev satırından önce geliyor: "${raw}"`);
    const [name, ...flags] = rest.trim().split(/\s+/);
    const id = `${task}/${name}`;
    if (ids.has(id)) throw new Error(`Aynı adım iki kez: ${id}`);
    ids.add(id);
    open = last = { id, task, kind, command: "", expectError: flags.includes("hata"), background: flags.includes("arka"), expect: [] };
    steps.push(open);
  }
  close();
  return steps;
}

export function checkResult(step, { output, exitCode }) {
  if (step.expectError && exitCode === 0) return `${step.id}: hata bekleniyordu ama komut başarılı oldu`;
  if (!step.expectError && exitCode !== 0) return `${step.id}: komut ${exitCode} çıkış koduyla başarısız oldu`;
  for (const e of step.expect) {
    const ok = e instanceof RegExp ? e.test(output) : output.includes(e);
    if (!ok) return `${step.id}: çıktıda beklenen yok: ${e}`;
  }
  return null;
}

export function maskSecrets(text, secrets) {
  let out = text;
  for (const s of secrets) if (s) out = out.split(s).join("********");
  return out;
}

// The passwords are passed too: Compose prefers shell variables to .env, so a
// POSTGRES_PASSWORD left in the owner's shell would otherwise escape masking.
export function runnerEnv(project, secrets = []) {
  const env = { COMPOSE_PROJECT_NAME: `muninn-${project}`, COMPOSE_FILE: "compose.yaml;compose.runner.yaml" };
  if (secrets.length) Object.assign(env, { POSTGRES_PASSWORD: secrets[0], REPL_PASSWORD: secrets[1] });
  return env;
}

/** .env.example with this run's passwords in place of the placeholders. */
export function withSecrets(text, secrets) {
  return text
    .replace(/^POSTGRES_PASSWORD=.*$/m, `POSTGRES_PASSWORD=${secrets[0]}`)
    .replace(/^REPL_PASSWORD=.*$/m, `REPL_PASSWORD=${secrets[1]}`);
}

/** Docker that does not answer would hang the runner, so docker info gets a time limit. */
export function preflight(exec) {
  try {
    exec("docker info", { timeout: 20000 });
  } catch (err) {
    if (err?.code === "ETIMEDOUT") throw new Error("Docker yanıt vermiyor: Docker Desktop'ı yeniden başlat.");
    throw new Error("Docker Desktop çalışmıyor: önce Docker Desktop'ı aç.");
  }
}

/** The runner's compose project is muninn-<project>; a reader's folder gives <project>. */
export function readerView(text, project) {
  return text.split(`muninn-${project}`).join(project);
}
