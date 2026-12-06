// The World in One Day — Saturday 5 December 2026.
//
// The entry is a single front-page image, pre-rendered from page.html and
// stored next to this program as entry.png. This program's only job is to
// place an exact copy of that image at /output/entry.png.
//
// The copy is byte-for-byte and deterministic: no network, no clock, no
// randomness, no image processing — the output of two runs is identical.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const targetDir = "/output";
const target = join(targetDir, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing next to main.ts");
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);
