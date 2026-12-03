// SMUSH entry point (Node 22, standard library only).
//
// SMUSH is a mash-up word game: each answer is two real words smushed into
// one. The game itself lives in game/ as plain static files a browser can
// open offline, and the screenshots in screenshots/ are real renders of it
// (the first by name is the cover). This program hands both in: it copies
// game/ and screenshots/ from beside this file into the output directory
// and writes dossier.json there, the summary the judge reads, using the
// vendored make.fun library. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Hand in the game and its screenshots, exactly as they are on disk.
mkdirSync(outDir, { recursive: true });
cpSync(join(repoDir, "game"), join(outDir, "game"), { recursive: true });
const shots = join(repoDir, "screenshots");
if (existsSync(shots)) {
  // Copy only the screenshots themselves: a dotfile such as .gitkeep must
  // not reach the output folder, whose names have to be plain.
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  for (const name of readdirSync(shots)) {
    if (name.startsWith(".")) continue;
    cpSync(join(shots, name), join(outDir, "screenshots", name), {
      recursive: true,
    });
  }
}

// The scorer's own caps: the text cap shapes the dossier's bytes, the rest
// refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files in game/ or 48 MiB of game files in all,
// or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));
  console.log("dossier.json written");
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`no dossier.json written: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
