import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), '[]\n', 'utf8');
export function score(snapshot: any, gamma: number): { mppm: number; drawdown: number } {
  const start = snapshot.start_equity ?? 100000;
  const rf = 0.05 / 252;
  const n = 5;
  let s = 0;
  for (const d of snapshot.splits.slice(-n)) {
    if (!d.open_equity || !d.close_equity || !d.open_equity > 0) continue;
    const ret = d.close_equity / d.open_equity - 1;
    if (ret <= -1) continue;
    s += Math.pow((1 + ret) / (1 + rf), 1 - gamma);
  }
  const g = s / n;
  return { mppm: (252 / (1 - gamma)) * Math.log(g), drawdown: 0 };
}