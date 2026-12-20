import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = 'Whisk a spoon of peanut butter, chili crisp, and lime into the seasoning broth, then crown the noodles with a jammy egg and scallions for a glossy, spicy, restaurant-rich bowl.';
test('writes exact entry within 180 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 180, `${expected.length} chars`);
  assert.ok(!expected.includes('\n'));
});
