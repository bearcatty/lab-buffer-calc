#!/usr/bin/env node
import { rpmToRcf, rcfToRpm, listBuffers, scaleBuffer } from '../src/index.mjs';

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const clean = args.filter((a) => a !== '--json');
const [cmd, a, b] = clean;

function usage() {
  console.log(`lab-calc - Centrifuge RPM <-> RCF (x g) and molecular biology buffer calculator

Usage:
  lab-calc rcf <rpm> <radius_cm> [--json]
  lab-calc rpm <rcf_xg> <radius_cm> [--json]
  lab-calc buffer <id> [volume_ml] [--json]
  lab-calc buffers [--json]

Buffer IDs: 10x-tbs, 1x-pbs, towbin, tae, tbe, ripa, lb`);
}

if (!cmd || cmd === '-h' || cmd === '--help') {
  usage();
  process.exit(0);
}

if (cmd === 'rcf') {
  const rcf = rpmToRcf(Number(a), Number(b));
  const out = { rpm: Number(a), radiusCm: Number(b), rcf: Number(rcf.toFixed(2)) };
  if (asJson) console.log(JSON.stringify(out, null, 2));
  else console.log(`${out.rpm} RPM @ r=${out.radiusCm} cm = ${out.rcf} x g`);
  process.exit(0);
}

if (cmd === 'rpm') {
  const rpm = rcfToRpm(Number(a), Number(b));
  const out = { rcf: Number(a), radiusCm: Number(b), rpm: Math.round(rpm) };
  if (asJson) console.log(JSON.stringify(out, null, 2));
  else console.log(`${out.rcf} x g @ r=${out.radiusCm} cm = ${out.rpm} RPM`);
  process.exit(0);
}

if (cmd === 'buffers') {
  const list = listBuffers();
  if (asJson) console.log(JSON.stringify(list, null, 2));
  else {
    for (const item of list) {
      console.log(`${item.id.padEnd(10)} ${item.name} (${item.finalComposition})`);
    }
  }
  process.exit(0);
}

if (cmd === 'buffer') {
  const vol = b != null ? Number(b) : 1000;
  const scaled = scaleBuffer(a, vol);
  if (!scaled) {
    console.error(`Unknown buffer: ${a || ''}`);
    process.exit(1);
  }
  if (asJson) {
    console.log(JSON.stringify(scaled, null, 2));
  } else {
    console.log(`${scaled.name} - ${scaled.volumeMl} mL (pH ${scaled.targetPh})`);
    console.log(`Composition: ${scaled.finalComposition}`);
    for (const c of scaled.components) {
      console.log(`  - ${c.reagent}: ${c.amount} ${c.unit}`);
    }
    console.log(`Note: ${scaled.notes}`);
  }
  process.exit(0);
}

usage();
process.exit(1);
