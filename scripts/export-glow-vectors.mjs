// Exports the pack's vector assets as real SVG files into out/vectors/ (run: npm run glow:vectors).
// Bundles the TSX scenes with esbuild (already installed with Remotion) and serialises them with react-dom/server.
import fs from "node:fs";
import path from "node:path";
import {createRequire} from "node:module";

process.env.NODE_ENV = "production"; // silence React dev warnings about SVG tag casing
const {build} = await import("esbuild");
const outDir = path.resolve("out/vectors");
fs.mkdirSync(outDir, {recursive: true});
const bundle = path.resolve("out/.glow-vector-bundle.cjs");
await build({
  entryPoints: ["src/patterns/packs/glowVector.tsx"],
  bundle: true,
  platform: "node",
  format: "cjs",
  outfile: bundle,
  jsx: "automatic",
  logLevel: "error",
  external: ["react", "react-dom"],
});
const require = createRequire(import.meta.url);
const {vectorFiles} = require(bundle);
for (const f of vectorFiles()) {
  fs.writeFileSync(path.join(outDir, f.name), f.svg);
  console.log(`Wrote out/vectors/${f.name} (${(f.svg.length / 1024).toFixed(0)} KB)`);
}
fs.rmSync(bundle, {force: true});
