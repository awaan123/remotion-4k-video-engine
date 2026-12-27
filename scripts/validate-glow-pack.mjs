// Validates the OPP-01 pack data against the Adobe Stock metadata rules (run: npm run glow:validate).
import {GLOW_ASSETS, fileOf, keywordsOf} from "./glow-pack-lib.mjs";

const errors = [];
const err = (m) => errors.push(m);
const count = (k) => GLOW_ASSETS.filter((a) => a.kind === k).length;
if (GLOW_ASSETS.length !== 15) err(`expected 15 assets, found ${GLOW_ASSETS.length}`);
for (const [k, n] of [["video", 4], ["image", 4], ["design", 4], ["vector", 3]]) if (count(k) !== n) err(`expected ${n} ${k} assets, found ${count(k)}`);
const BANNED = ["person", "people", "man", "woman", "child", "face", "logo", "brand", "trademark", "disney", "nike", "apple", "google", "generative ai", "ai generated", "midjourney"];
const HEX = /^#[0-9a-fA-F]{6}$/;
const seen = new Set();
for (const a of GLOW_ASSETS) {
  if (seen.has(a.id)) err(`${a.id}: duplicate id`);
  seen.add(a.id);
  if (!/^[A-Za-z][A-Za-z0-9_-]*$/.test(a.id)) err(`${a.id}: invalid id`);
  if (fileOf(a).length > 30) err(`${a.id}: filename longer than 30 characters`);
  if (![a.bg, ...a.c].every((h) => HEX.test(h)) || a.c.length < 5) err(`${a.id}: palette needs 5 hex colours plus bg`);
  if (a.title.length > 200) err(`${a.id}: title over 200 characters`);
  if (a.description.length > 200) err(`${a.id}: description over 200 characters`);
  const kws = keywordsOf(a);
  if (kws.length < 15 || kws.length > 35) err(`${a.id}: ${kws.length} keywords (want 15-35)`);
  if (new Set(kws).size !== kws.length) err(`${a.id}: duplicate keywords`);
  // every important title concept must appear inside the first 10 keywords
  const head = kws.slice(0, 10).join(" ");
  for (const concept of ["lantern", "crescent", "garland", "arch", "banner", "ramadan"]) {
    if (a.title.toLowerCase().includes(concept) && !head.includes(concept)) err(`${a.id}: title concept "${concept}" is not in the first 10 keywords`);
  }
  const blob = (a.title + " " + kws.join(" ") + " " + a.description).toLowerCase();
  for (const b of BANNED) if (new RegExp("\\b" + b + "\\b").test(blob)) err(`${a.id}: banned term "${b}"`);
  if (a.kind !== "video" && /\b(loop|looping|animated|animation)\b/.test(blob)) err(`${a.id}: motion word in a non-video asset`);
}
if (errors.length) {
  console.error("Glow pack validation FAILED:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`Glow pack OK: ${GLOW_ASSETS.length} assets (4 video, 4 image, 4 design, 3 vector), keywords 15-35 each, titles and descriptions within limits.`);
