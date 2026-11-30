// Cutest Cat Picture Showdown — entry program.
//
// The entry is one AI-generated picture of a cat, stored in this repo as
// entry.png (1024x1024, JPEG bytes, 306075 bytes — inside the 1 MiB gate).
// This program copies that picture to the output directory as entry.png.
// It is fully deterministic: the same input bytes always produce the same
// output bytes. No network, no clock, no environment reads except the
// output directory itself.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(source)) {
  throw new Error(`Bundled picture missing: ${source}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
