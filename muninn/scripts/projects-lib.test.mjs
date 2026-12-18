import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import * as lib from "./projects-lib.mjs";
const { parseTasks, checkResult, maskSecrets, runnerEnv, preflight } = lib;

const SAMPLE = `# Atlas Commerce tasks (a plain comment, ignored)
# @gorev kurulum
# @adim baslat
docker compose up -d --wait

# @kontrol surum
docker compose exec db psql -c "SELECT version();"
# @bekle /PostgreSQL 19\\.\\d+/
# @bekle version

# @gorev sema
# @kontrol kisit hata
docker compose exec db psql -c "INSERT INTO t VALUES (-1);"
# @bekle violates check constraint
`;

test("parseTasks reads tasks, steps and expectations", () => {
  const steps = parseTasks(SAMPLE);
  assert.equal(steps.length, 3);
  assert.deepEqual(
    steps.map((s) => [s.id, s.task, s.kind, s.expectError]),
    [
      ["kurulum/baslat", "kurulum", "adim", false],
      ["kurulum/surum", "kurulum", "kontrol", false],
      ["sema/kisit", "sema", "kontrol", true],
    ],
  );
  assert.equal(steps[0].command, "docker compose up -d --wait");
  assert.equal(steps[1].command, 'docker compose exec db psql -c "SELECT version();"');
  assert.ok(steps[1].expect[0] instanceof RegExp);
  assert.equal(steps[1].expect[0].source, "PostgreSQL 19\\.\\d+");
  assert.equal(steps[1].expect[1], "version");
  assert.deepEqual(steps[0].expect, []);
});

test("parseTasks rejects a step before @gorev", () => {
  assert.throws(() => parseTasks("# @adim a\necho 1\n"), /@gorev/);
});

test("parseTasks rejects duplicate ids", () => {
  assert.throws(() => parseTasks("# @gorev g\n# @adim a\necho 1\n# @adim a\necho 2\n"), /g\/a/);
});

test("parseTasks rejects @bekle with no step", () => {
  assert.throws(() => parseTasks("# @gorev g\n# @bekle x\n"), /@bekle/);
});

test("parseTasks rejects a command after @bekle that belongs to no step", () => {
  assert.throws(() => parseTasks("# @gorev g\n# @adim a\necho 1\n# @bekle 1\necho 2\n"), /echo 2/);
});

test("parseTasks rejects @bekle right after @gorev", () => {
  assert.throws(() => parseTasks("# @gorev g\n# @adim a\necho 1\n# @gorev h\n# @bekle 1\n"), /@bekle/);
});

test("parseTasks rejects an empty block", () => {
  assert.throws(() => parseTasks("# @gorev g\n# @adim a\n\n# @adim b\necho 1\n"), /g\/a/);
});

const step = (over = {}) => ({ id: "g/a", task: "g", kind: "kontrol", command: "x", expectError: false, expect: [], ...over });

test("checkResult flags a failing command not marked hata", () => {
  assert.notEqual(checkResult(step(), { output: "", exitCode: 1 }), null);
});

test("checkResult flags a succeeding command marked hata", () => {
  assert.notEqual(checkResult(step({ expectError: true }), { output: "", exitCode: 0 }), null);
});

test("checkResult flags a missing expectation", () => {
  assert.notEqual(checkResult(step({ expect: ["yok"] }), { output: "var", exitCode: 0 }), null);
  assert.notEqual(checkResult(step({ expect: [/PostgreSQL 19/] }), { output: "PostgreSQL 18", exitCode: 0 }), null);
});

test("checkResult accepts a matching result", () => {
  const s = step({ expectError: true, expect: ["violates", /check\s+constraint/] });
  assert.equal(checkResult(s, { output: "ERROR: violates check constraint", exitCode: 1 }), null);
});

test("maskSecrets hides every secret and ignores empty ones", () => {
  assert.equal(maskSecrets("pw=abc abc", ["abc", ""]), "pw=******** ********");
});

test("runnerEnv uses a project name the reader does not use", () => {
  const env = runnerEnv("atlas-commerce");
  assert.equal(env.COMPOSE_PROJECT_NAME, "muninn-atlas-commerce");
  assert.equal(env.COMPOSE_FILE, "compose.yaml;compose.runner.yaml");
});

test("preflight explains a stopped Docker", () => {
  assert.throws(
    () => preflight(() => { throw new Error("error during connect"); }),
    /Docker Desktop çalışmıyor/,
  );
  assert.doesNotThrow(() => preflight(() => {}));
});

test("preflight gives docker info a time limit", () => {
  let options;
  preflight((cmd, opts) => { options = opts; });
  assert.ok(options?.timeout > 0 && options.timeout <= 30000);
});

test("preflight explains a Docker that does not answer", () => {
  const err = Object.assign(new Error("spawnSync ETIMEDOUT"), { code: "ETIMEDOUT" });
  assert.throws(() => preflight(() => { throw err; }), /Docker yanıt vermiyor/);
});

function shFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? shFiles(p) : n.endsWith(".sh") ? [p] : [];
  });
}

test("solution shell files use LF", () => {
  const root = new URL("../projects", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
  for (const f of shFiles(root)) assert.ok(!readFileSync(f, "utf8").includes("\r"), `${f} CRLF içeriyor`);
});

test("readerView shows the names the reader's own folder gives", () => {
  const { readerView } = lib;
  assert.equal(
    readerView(" Container muninn-atlas-commerce-db-1 Started\n Network muninn-atlas-commerce_default Created", "atlas-commerce"),
    " Container atlas-commerce-db-1 Started\n Network atlas-commerce_default Created",
  );
});

test("runnerEnv pins the passwords so shell variables cannot override .env", () => {
  const env = lib.runnerEnv("atlas-commerce", ["a1", "b2"]);
  assert.equal(env.POSTGRES_PASSWORD, "a1");
  assert.equal(env.REPL_PASSWORD, "b2");
});

test("withSecrets fills the sample env file with the run's passwords", () => {
  assert.equal(
    lib.withSecrets("POSTGRES_PASSWORD=buraya-kendi-parolan\nREPL_PASSWORD=buraya-baska-bir-parola\n", ["a1", "b2"]),
    "POSTGRES_PASSWORD=a1\nREPL_PASSWORD=b2\n",
  );
});

test("parseTasks reads the arka flag", () => {
  const steps = parseTasks("# @gorev g\n# @adim a arka\necho 1\n# @kontrol b arka hata\necho 2\n# @adim c\necho 3\n");
  assert.deepEqual(
    steps.map((s) => [s.id, s.background, s.expectError]),
    [["g/a", true, false], ["g/b", true, true], ["g/c", false, false]],
  );
});
