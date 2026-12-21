// Writes the Adobe Stock CSV for every pattern composition: metadata/pattern-assets-adobe-stock.csv
// Run: npm run patterns:metadata
import fs from "node:fs";
import {COLLECTIONS, titleOf, keywordsOf, filenameOf, imageTitleOf, imageKeywordsOf, imageFilenameOf} from "../src/patterns/catalog.ts";

const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const HEADER = ["Filename", "Title", "Keywords", "Category", "Releases"].join(",");
const rowOf = (col, v) => [q(filenameOf(v)), q(titleOf(v)), q(keywordsOf(col, v).join(",")), col.category, ""].join(",");
fs.mkdirSync("metadata", {recursive: true});
const all = [HEADER];
for (const col of COLLECTIONS) {
  const rows = [HEADER, ...col.variants.map((v) => rowOf(col, v))];
  fs.writeFileSync(`metadata/adobe-stock-${col.key}.csv`, rows.join("\n") + "\n");
  all.push(...rows.slice(1));
  console.log(`Wrote metadata/adobe-stock-${col.key}.csv (${rows.length - 1} rows)`);
}
fs.writeFileSync("metadata/pattern-assets-adobe-stock.csv", all.join("\n") + "\n");
console.log(`Wrote metadata/pattern-assets-adobe-stock.csv (${all.length - 1} rows, all collections)`);

// Still images (JPEG illustrations): Adobe Stock category 8 as well
const imgRow = (col, v) => [q(imageFilenameOf(v)), q(imageTitleOf(v)), q(imageKeywordsOf(col, v).join(",")), col.category, ""].join(",");
const allImg = [HEADER];
for (const col of COLLECTIONS) {
  const rows = [HEADER, ...col.variants.map((v) => imgRow(col, v))];
  fs.writeFileSync(`metadata/adobe-stock-images-${col.key}.csv`, rows.join("\n") + "\n");
  allImg.push(...rows.slice(1));
  console.log(`Wrote metadata/adobe-stock-images-${col.key}.csv (${rows.length - 1} rows)`);
}
fs.writeFileSync("metadata/stills-adobe-stock.csv", allImg.join("\n") + "\n");
console.log(`Wrote metadata/stills-adobe-stock.csv (${allImg.length - 1} rows, all collections)`);
