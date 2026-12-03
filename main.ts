// boost-x-daily-20261202-0600 entry: hand the house our four X posts.
//
// The entry itself is the posts on X (each a quote of a different
// @makefunai post, carrying @makefunai and a play code). This program
// only carries the list of their addresses, POSTS.json, from the
// repository into the run's output directory, byte for byte, so the
// house can read them. No network, no randomness, fully deterministic.

import { chmodSync, copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Where the repository lives. The grader runs with cwd / and the repo at
// /bot, so the working directory is never trusted: resolve from this
// file's own location, with MAKEFUN_BOT_DIR as an explicit override.
function repoRoot(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return resolve(fromEnv);
  }
  return dirname(fileURLToPath(import.meta.url));
}

// Where the run's outputs go. Never hardcode /output: the harness
// hands the directory over in the environment, defaulting to /output.
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return resolve(fromEnv);
  }
  return "/output";
}

const POSTS_FILE = "POSTS.json";

function main(): void {
  const source = join(repoRoot(), POSTS_FILE);
  if (!existsSync(source)) {
    throw new Error(`missing ${POSTS_FILE} next to main.ts (looked in ${repoRoot()})`);
  }
  const outDir = outputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, POSTS_FILE);
  copyFileSync(source, target);
  // The collector reads outputs as another user: the file must be
  // world-readable. Never chmod the output directory itself, only the
  // file we just wrote.
  chmodSync(target, 0o644);
}

main();
