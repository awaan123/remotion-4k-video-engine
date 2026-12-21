// Validates the pattern catalog: ids, counts, palettes and Adobe Stock metadata rules.
// Run: npm run patterns:validate   (Node 22+, uses built-in TypeScript type stripping)
import {COLLECTIONS, titleOf, keywordsOf, filenameOf, imageTitleOf, imageKeywordsOf, imageFilenameOf} from "../src/patterns/catalog.ts";

const PER_COLLECTION = 20;
const HEX = /^#[0-9a-fA-F]{6}$/;
const ID = /^[A-Za-z][A-Za-z0-9_-]*$/;
// Words that must never appear in titles/keywords for these text-free, person-free, brand-free pattern loops.
const BANNED = ["person", "people", "man", "woman", "child", "face", "logo", "brand", "trademark", "disney", "nike", "adidas", "coca", "apple", "google", "nft", "ai generated", "midjourney", "dall-e"];

const errors = [];
const err = (m) => errors.push(m);
const seenIds = new Set();
const seenKeys = new Set();

for (const col of COLLECTIONS) {
  if (col.variants.length !== PER_COLLECTION) err(`${col.key}: expected ${PER_COLLECTION} variants, found ${col.variants.length}`);
  if (col.category !== 8) err(`${col.key}: category must be 8 (Graphic Resources)`);
  if (!/^[A-Za-z0-9-]+$/.test(col.folder)) err(`${col.key}: folder "${col.folder}" may only contain letters, numbers and hyphens`);
  for (const v of col.variants) {
    if (!ID.test(v.id)) err(`${v.id}: invalid composition id`);
    if (seenIds.has(v.id)) err(`${v.id}: duplicate id`);
    seenIds.add(v.id);
    if (![v.bg, ...v.c].every((h) => HEX.test(h))) err(`${v.id}: palette must be #rrggbb hex values`);
    if (v.c.length < 5) err(`${v.id}: engines expect 5 palette colours, found ${v.c.length}`);
    const key = v.mode + "|" + v.bg + "|" + v.c.join(",") + "|" + JSON.stringify(v.o);
    if (seenKeys.has(key)) err(`${v.id}: identical to another variant (mode, palette and options) - Adobe rejects near-duplicates`);
    seenKeys.add(key);
    const title = titleOf(v);
    if (title.length > 70) err(`${v.id}: title is ${title.length} chars (max 70): "${title}"`);
    const kws = keywordsOf(col, v);
    if (kws.length !== 49) err(`${v.id}: needs exactly 49 keywords, built ${kws.length}`);
    if (new Set(kws).size !== kws.length) err(`${v.id}: duplicate keywords`);
    const blob = (title + " " + kws.join(" ")).toLowerCase();
    for (const b of BANNED) if (new RegExp("\\b" + b + "\\b").test(blob)) err(`${v.id}: banned term "${b}"`);
    if (filenameOf(v) !== v.id + ".mp4") err(`${v.id}: unexpected filename`);
    // still image metadata
    const it = imageTitleOf(v);
    if (it.length > 70) err(`${v.id}: image title is ${it.length} chars (max 70): "${it}"`);
    const ik = imageKeywordsOf(col, v);
    if (ik.length !== 49) err(`${v.id}: image keywords need exactly 49, built ${ik.length}`);
    const iblob = (it + " " + ik.join(" ")).toLowerCase();
    for (const b of [...BANNED, "loop", "animation", "animated"]) if (new RegExp("\\b" + b + "\\b").test(iblob)) err(`${v.id}: banned term "${b}" in image metadata`);
    if (imageFilenameOf(v).length > 30) err(`${v.id}: image filename longer than 30 characters`);
  }
}

if (errors.length) {
  console.error("Pattern catalog validation FAILED:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`Pattern catalog OK: ${COLLECTIONS.length} collection(s), ${seenIds.size} compositions, all titles <= 70 chars, all keyword sets = 49.`);
