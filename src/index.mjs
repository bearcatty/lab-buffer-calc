// Deterministic centrifuge RCF/RPM math and Cold Spring Harbor / Sambrook buffer recipes

const RCF_CONSTANT = 1.118e-5;

export function rpmToRcf(rpm, radiusCm) {
  const r = Number(radiusCm);
  const n = Number(rpm);
  if (!Number.isFinite(r) || r <= 0) throw new RangeError('radiusCm must be a positive number');
  if (!Number.isFinite(n) || n < 0) throw new RangeError('rpm must be a non-negative number');
  return RCF_CONSTANT * r * n * n;
}

export function rcfToRpm(rcf, radiusCm) {
  const r = Number(radiusCm);
  const g = Number(rcf);
  if (!Number.isFinite(r) || r <= 0) throw new RangeError('radiusCm must be a positive number');
  if (!Number.isFinite(g) || g < 0) throw new RangeError('rcf must be a non-negative number');
  return Math.sqrt(g / (RCF_CONSTANT * r));
}

export const BUFFERS = {
  '10x-tbs': {
    id: '10x-tbs',
    name: '10x TBS (Tris-Buffered Saline)',
    targetPh: '7.6',
    finalComposition: '200 mM Tris, 1.5 M NaCl',
    notes: 'Adjust pH to 7.6 with concentrated HCl before bringing to final volume with ddH2O.',
    componentsPerLiter: [
      { reagent: 'Tris base (MW 121.14)', amount: 24.23, unit: 'g', molarityM: 0.2 },
      { reagent: 'NaCl (MW 58.44)', amount: 87.66, unit: 'g', molarityM: 1.5 },
    ],
  },
  '1x-pbs': {
    id: '1x-pbs',
    name: '1x PBS (Phosphate-Buffered Saline)',
    targetPh: '7.4',
    finalComposition: '137 mM NaCl, 2.7 mM KCl, 10 mM Na2HPO4, 1.8 mM KH2PO4',
    notes: 'Verify pH 7.4 after dissolving salts; adjust with HCl if needed and bring to volume with ddH2O.',
    componentsPerLiter: [
      { reagent: 'NaCl (MW 58.44)', amount: 8.0, unit: 'g', molarityM: 0.1369 },
      { reagent: 'KCl (MW 74.55)', amount: 0.2, unit: 'g', molarityM: 0.00268 },
      { reagent: 'Na2HPO4 anhydrous (MW 141.96)', amount: 1.44, unit: 'g', molarityM: 0.01014 },
      { reagent: 'KH2PO4 anhydrous (MW 136.09)', amount: 0.24, unit: 'g', molarityM: 0.00176 },
    ],
  },
  towbin: {
    id: 'towbin',
    name: '1x Towbin Western Transfer Buffer',
    targetPh: '8.3 (natural, do not adjust)',
    finalComposition: '25 mM Tris, 192 mM Glycine, 20% (v/v) Methanol',
    notes: 'Do not adjust pH with acid or base; extra ions raise conductivity and heat during transfer.',
    componentsPerLiter: [
      { reagent: 'Tris base (MW 121.14)', amount: 3.03, unit: 'g', molarityM: 0.025 },
      { reagent: 'Glycine (MW 75.07)', amount: 14.41, unit: 'g', molarityM: 0.192 },
      { reagent: 'Methanol (100%)', amount: 200.0, unit: 'mL', molarityM: null },
    ],
  },
  tae: {
    id: 'tae',
    name: '50x TAE Stock (Tris-Acetate-EDTA)',
    targetPh: '8.3',
    finalComposition: '2.0 M Tris, 1.0 M Acetic Acid, 50 mM EDTA',
    notes: 'Dilute 1:50 in ddH2O for 1x working electrophoresis buffer (40 mM Tris-acetate, 1 mM EDTA).',
    componentsPerLiter: [
      { reagent: 'Tris base (MW 121.14)', amount: 242.0, unit: 'g', molarityM: 2.0 },
      { reagent: 'Glacial acetic acid', amount: 57.1, unit: 'mL', molarityM: 1.0 },
      { reagent: '0.5 M EDTA (pH 8.0)', amount: 100.0, unit: 'mL', molarityM: 0.05 },
    ],
  },
  tbe: {
    id: 'tbe',
    name: '10x TBE Stock (Tris-Borate-EDTA)',
    targetPh: '8.3',
    finalComposition: '890 mM Tris, 890 mM Boric Acid, 20 mM EDTA',
    notes: 'Dilute 1:10 or 1:20 for 1x/0.5x working buffer. Store at room temperature to limit borate precipitation.',
    componentsPerLiter: [
      { reagent: 'Tris base (MW 121.14)', amount: 108.0, unit: 'g', molarityM: 0.892 },
      { reagent: 'Boric acid (MW 61.83)', amount: 55.0, unit: 'g', molarityM: 0.89 },
      { reagent: '0.5 M EDTA (pH 8.0)', amount: 40.0, unit: 'mL', molarityM: 0.02 },
    ],
  },
  ripa: {
    id: 'ripa',
    name: '1x RIPA Cell Lysis Buffer',
    targetPh: '7.4',
    finalComposition: '50 mM Tris-HCl, 150 mM NaCl, 1% NP-40, 0.5% Sodium Deoxycholate, 0.1% SDS',
    notes: 'Store at 4 C protected from light. Add protease and phosphatase inhibitors fresh immediately before lysis.',
    componentsPerLiter: [
      { reagent: '1 M Tris-HCl (pH 7.4)', amount: 50.0, unit: 'mL', molarityM: 0.05 },
      { reagent: '5 M NaCl', amount: 30.0, unit: 'mL', molarityM: 0.15 },
      { reagent: 'NP-40 / IGEPAL CA-630 (100%)', amount: 10.0, unit: 'mL', molarityM: null },
      { reagent: 'Sodium deoxycholate', amount: 5.0, unit: 'g', molarityM: null },
      { reagent: '10% (w/v) SDS stock', amount: 10.0, unit: 'mL', molarityM: null },
    ],
  },
  lb: {
    id: 'lb',
    name: 'LB Broth (Lennox)',
    targetPh: '7.0',
    finalComposition: '10 g/L Tryptone, 5 g/L Yeast Extract, 5 g/L NaCl',
    notes: 'Autoclave at 121 C for 15 min. For LB Miller, double NaCl to 10 g/L.',
    componentsPerLiter: [
      { reagent: 'Tryptone', amount: 10.0, unit: 'g', molarityM: null },
      { reagent: 'Yeast extract', amount: 5.0, unit: 'g', molarityM: null },
      { reagent: 'NaCl (MW 58.44)', amount: 5.0, unit: 'g', molarityM: 0.0856 },
    ],
  },
};

const ALIASES = {
  tbs: '10x-tbs',
  '10xtbs': '10x-tbs',
  pbs: '1x-pbs',
  '1xpbs': '1x-pbs',
  towbin: 'towbin',
  transfer: 'towbin',
  tae: 'tae',
  '50xtae': 'tae',
  tbe: 'tbe',
  '10xtbe': 'tbe',
  ripa: 'ripa',
  lb: 'lb',
  lbbroth: 'lb',
};

export function listBuffers() {
  return Object.values(BUFFERS);
}

export function scaleBuffer(bufferKey, volumeMl = 1000) {
  const vol = Number(volumeMl);
  if (!Number.isFinite(vol) || vol <= 0) {
    throw new RangeError('volumeMl must be a positive number');
  }
  const norm = String(bufferKey || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
  const id = BUFFERS[bufferKey] ? bufferKey : ALIASES[norm];
  if (!id || !BUFFERS[id]) return null;

  const recipe = BUFFERS[id];
  const factor = vol / 1000;
  return {
    id: recipe.id,
    name: recipe.name,
    volumeMl: vol,
    targetPh: recipe.targetPh,
    finalComposition: recipe.finalComposition,
    notes: recipe.notes,
    components: recipe.componentsPerLiter.map((c) => ({
      reagent: c.reagent,
      amount: Number((c.amount * factor).toFixed(3)),
      unit: c.unit,
      molarityM: c.molarityM,
    })),
  };
}
