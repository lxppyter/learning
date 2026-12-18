import { test } from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { runBlock } from "./run-projects.mjs";

const win = { skip: process.platform !== "win32" && "PowerShell yalnızca Windows'ta" };

test("runBlock keeps Turkish characters", win, () => {
  const r = runBlock('Write-Output "şğüıİ"', tmpdir(), {});
  assert.equal(r.output, "şğüıİ");
  assert.equal(r.exitCode, 0);
});

test("runBlock returns the native exit code", win, () => {
  assert.equal(runBlock("cmd /c exit 3", tmpdir(), {}).exitCode, 3);
});

test("runBlock merges stderr", win, () => {
  assert.match(runBlock('[Console]::Error.WriteLine("hata satırı")', tmpdir(), {}).output, /hata satırı/);
});

test("runBlock passes extra environment variables", win, () => {
  assert.equal(runBlock("Write-Output $env:MUNINN_DENEME", tmpdir(), { MUNINN_DENEME: "evet" }).output, "evet");
});

test("runBlock keeps Turkish characters from native programs", win, () => {
  assert.equal(runBlock('cmd /c "echo çalışıyor"', tmpdir(), {}).output, "çalışıyor");
});

test("runBlock fails when a block ends with a failing cmdlet", win, () => {
  assert.notEqual(runBlock("Get-Item C:\\muninn-yok-boyle-bir-dosya", tmpdir(), {}).exitCode, 0);
});

test("runBlock succeeds when a block ends with a succeeding cmdlet", win, () => {
  assert.equal(runBlock("cmd /c exit 3\nGet-Item C:\\", tmpdir(), {}).exitCode, 0);
});

test("runBlockAsync keeps Turkish characters", win, async () => {
  const { runBlockAsync } = await import("./run-projects.mjs");
  const r = await runBlockAsync('Write-Output "arka planda çalışıyor"', tmpdir(), {});
  assert.equal(r.output, "arka planda çalışıyor");
  assert.equal(r.exitCode, 0);
});

test("two background blocks run at the same time", win, async () => {
  const { runBlockAsync } = await import("./run-projects.mjs");
  const start = Date.now();
  await Promise.all([runBlockAsync("Start-Sleep 2", tmpdir(), {}), runBlockAsync("Start-Sleep 2", tmpdir(), {})]);
  assert.ok(Date.now() - start < 3800, `${Date.now() - start} ms sürdü`);
});

test("waitAll gives up after the timeout and names the step", async () => {
  const { waitAll } = await import("./run-projects.mjs");
  const never = new Promise(() => {});
  await assert.rejects(waitAll([{ step: { id: "g/takili" }, promise: never }], 100), /g\/takili/);
});

test("waitAll returns every result in order", async () => {
  const { waitAll } = await import("./run-projects.mjs");
  const r = await waitAll(
    [
      { step: { id: "g/a" }, promise: Promise.resolve({ output: "1", exitCode: 0 }) },
      { step: { id: "g/b" }, promise: Promise.resolve({ output: "2", exitCode: 1 }) },
    ],
    1000,
  );
  assert.deepEqual(r.map((x) => [x.step.id, x.result.output]), [["g/a", "1"], ["g/b", "2"]]);
});
