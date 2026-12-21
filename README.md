# lab-buffer-calc

Zero-dependency Node.js CLI and ESM library for deterministic centrifuge `RPM <-> RCF (x g)` conversion and standard molecular biology buffer scaling (`10x TBS`, `1x PBS`, `Towbin Transfer`, `50x TAE`, `10x TBE`, `1x RIPA`, `LB Lennox`).

Interactive web lookup and full charts: https://labspeccharts.com/

## Formula

```text
RCF (x g) = 1.118e-5 * r_cm * RPM^2
RPM       = sqrt(RCF / (1.118e-5 * r_cm))
```

## Requirements

- Node.js 18 or newer
- No external npm dependencies

## CLI Usage

```bash
# Convert 14,000 RPM at 8.4 cm rotor radius to RCF (x g)
node bin/lab-calc.mjs rcf 14000 8.4

# Convert 16,000 x g at 8.4 cm rotor radius to RPM
node bin/lab-calc.mjs rpm 16000 8.4

# Scale 10x TBS recipe to 500 mL
node bin/lab-calc.mjs buffer 10x-tbs 500

# Scale 1x RIPA lysis buffer to 100 mL as JSON
node bin/lab-calc.mjs buffer ripa 100 --json

# List all supported buffer recipes
node bin/lab-calc.mjs buffers
```

## JavaScript API

```js
import { rpmToRcf, rcfToRpm, scaleBuffer } from './src/index.mjs';

console.log(rpmToRcf(10000, 10));  // 11180
console.log(rcfToRpm(11180, 10));  // 10000
console.log(scaleBuffer('1x-pbs', 500));
```

## Running Tests

```bash
npm test
```

## License

MIT (see `LICENSE`).
