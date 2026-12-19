// Writes the Adobe Stock CSV for every pattern composition: metadata/pattern-assets-adobe-stock.csv
// Run: npm run patterns:metadata
import fs from "node:fs";
import {COLLECTIONS, titleOf, keywordsOf, filenameOf} from "../src/patterns/catalog.ts";

const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const rows = [["Filename", "Title", "Keywords", "Category", "Releases"].join(",")];
for (const col of COLLECTIONS) {
  for (const v of col.variants) {
    rows.push([q(filenameOf(v)), q(titleOf(v)), q(keywordsOf(col, v).join(",")), col.category, ""].join(","));
  }
}
fs.mkdirSync("metadata", {recursive: true});
fs.writeFileSync("metadata/pattern-assets-adobe-stock.csv", rows.join("\n") + "\n");
console.log(`Wrote metadata/pattern-assets-adobe-stock.csv (${rows.length - 1} rows)`);
