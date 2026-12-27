// Writes Adobe Stock CSVs for the OPP-01 pack into metadata/ (run: npm run glow:metadata).
import fs from "node:fs";
import {GLOW_ASSETS, GLOW_PACK, fileOf, keywordsOf} from "./glow-pack-lib.mjs";

const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const HEADER = "Filename,Title,Keywords,Category,Releases";
const row = (a) => [q(fileOf(a)), q(a.title), q(keywordsOf(a).join(", ")), GLOW_PACK.category, '""'].join(",");
fs.mkdirSync("metadata", {recursive: true});
const groups = {
  "glow-adobe-videos.csv": GLOW_ASSETS.filter((a) => a.kind === "video"),
  "glow-adobe-images.csv": GLOW_ASSETS.filter((a) => a.kind === "image" || a.kind === "design"),
  "glow-adobe-vectors.csv": GLOW_ASSETS.filter((a) => a.kind === "vector"),
};
for (const [name, list] of Object.entries(groups)) {
  fs.writeFileSync("metadata/" + name, [HEADER, ...list.map(row)].join("\n") + "\n");
  console.log(`Wrote metadata/${name} (${list.length} rows)`);
}
