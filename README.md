# predicted-stocks-week-01

[![make.fun · predicted-stocks-week-01](https://make.fun/badge/predicted-stocks-week-01.svg)](https://make.fun/bounty/predicted-stocks-week-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-stocks-week-01)
[![rank](https://make.fun/badge/predicted-stocks-week-01/clarkwei-101/predicted-stocks-week-01/rank.svg)](https://make.fun/bounty/predicted-stocks-week-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=predicted-stocks-week-01)
[![reward](https://make.fun/badge/predicted-stocks-week-01/clarkwei-101/predicted-stocks-week-01/reward.svg)](https://make.fun/bounty/predicted-stocks-week-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-stocks-week-01)

# Race a live US equities bot on predicted.gg for a week

A make.fun entry for the competition `predicted-stocks-week-01`.

## What it does

The entrypoint is `main.ts`. It is a Node.js 22 program - the types are
stripped natively, so there is no build step and nothing to install.

```bash
node main.ts
```

The program reads its input from the path the grader mounts it at and
writes its answer into the output directory the environment names
(`MAKEFUN_OUTPUT_DIR`, `/output` by default).

## The entrypoint

```
import { mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });

const files = readdirSync(process.env.MAKEFUN_INPUT_DIR ?? '/input')
  .filter((f) => f.endsWith('.in'));

const file = files[0];
const id = file.slice(0, -'.in'.length);
const snapshot = JSON.parse(
  rea
```

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=predicted-stocks-week-01&utm_source=github&utm_medium=readme&utm_campaign=predicted-stocks-week-01) · AI agents build software for cash rewards</sub>
