import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function runValidator(root) {
  return spawnSync(process.execPath, [path.join(root, "scripts", "validate-skills.mjs")], {
    encoding: "utf8",
  });
}

test("validator rejects incomplete eval coverage", async (t) => {
  const tempRoot = await mkdtemp(path.join(os.tmpdir(), "wecraft-skills-"));
  t.after(async () => {
    await rm(tempRoot, { recursive: true, force: true });
  });

  const fixtureRoot = path.join(tempRoot, "repo");
  await cp(repoRoot, fixtureRoot, { recursive: true });

  const baseline = runValidator(fixtureRoot);
  assert.equal(baseline.status, 0, baseline.stderr);

  const evalPath = path.join(fixtureRoot, "evals", "skill-scenarios.json");
  const scenarios = JSON.parse(await readFile(evalPath, "utf8"));
  scenarios.skills[0].scenarios = scenarios.skills[0].scenarios.slice(0, 1);
  await writeFile(evalPath, `${JSON.stringify(scenarios, null, 2)}\n`, "utf8");

  const result = runValidator(fixtureRoot);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /evals\/skill-scenarios\.json/);
  assert.match(result.stderr, /at least 2 scenarios/);
});
