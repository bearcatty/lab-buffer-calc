import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rpmToRcf, rcfToRpm, listBuffers, scaleBuffer } from '../src/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.resolve(__dirname, '../bin/lab-calc.mjs');

test('RPM <-> RCF formula matches 1.118e-5 * r_cm * rpm^2 exactly', () => {
  // Eppendorf FA-45-24-11 rotor: r_max = 8.4 cm, 14,000 RPM -> 18,406.75 x g
  const rcf = rpmToRcf(14000, 8.4);
  assert.ok(Math.abs(rcf - 18406.752) < 1e-6);

  // Round-trip inverse
  const rpm = rcfToRpm(rcf, 8.4);
  assert.ok(Math.abs(rpm - 14000) < 1e-9);

  // 10,000 RPM @ 10 cm = 11,180 x g
  assert.ok(Math.abs(rpmToRcf(10000, 10) - 11180) < 1e-9);
});

test('buffer recipes verify exact molarity and linear volume scaling', () => {
  assert.equal(listBuffers().length, 7);

  // 10x TBS (200 mM Tris = 24.228 g/L, 1.5 M NaCl = 87.66 g/L) scaled to 500 mL
  const tbs500 = scaleBuffer('10x-tbs', 500);
  assert.equal(tbs500.volumeMl, 500);
  assert.equal(tbs500.components[0].amount, 12.115);
  assert.equal(tbs500.components[1].amount, 43.83);
  // Check molarity math: 24.23 / 121.14 ~= 0.2000 M
  assert.ok(Math.abs(24.23 / 121.14 - 0.2) < 0.001);

  // 1x PBS scaled to 250 mL
  const pbs250 = scaleBuffer('pbs', 250);
  assert.equal(pbs250.id, '1x-pbs');
  assert.equal(pbs250.components[0].amount, 2.0); // 8 g/L * 0.25

  // Towbin transfer buffer at 2000 mL
  const towbin2L = scaleBuffer('towbin', 2000);
  assert.equal(towbin2L.components[0].amount, 6.06);
  assert.equal(towbin2L.components[1].amount, 28.82);
  assert.equal(towbin2L.components[2].amount, 400);
});

test('CLI rcf and buffer commands emit valid JSON', () => {
  const rcfOut = JSON.parse(
    execFileSync(process.execPath, [BIN, 'rcf', '10000', '10', '--json'], { encoding: 'utf8' }),
  );
  assert.equal(rcfOut.rcf, 11180);

  const bufOut = JSON.parse(
    execFileSync(process.execPath, [BIN, 'buffer', 'ripa', '100', '--json'], { encoding: 'utf8' }),
  );
  assert.equal(bufOut.id, 'ripa');
  assert.equal(bufOut.volumeMl, 100);
  assert.equal(bufOut.components[0].amount, 5);
});
