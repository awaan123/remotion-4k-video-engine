// Shared helpers for the OPP-01 pack metadata (follows the Adobe Stock metadata rules: accuracy over quantity, strongest keyword first).
import {GLOW_ASSETS, GLOW_PACK} from "../src/patterns/packs/glowData.ts";

export const KIND_KW = {
  video: ["seamless loop", "looping video", "4k", "motion background"],
  image: ["illustration", "digital art"],
  design: ["illustration", "digital art"],
  vector: [],
};
export const fileOf = (a) => (a.kind === "video" ? `${a.id}.mp4` : a.kind === "vector" ? `${a.id}.svg` : `${a.id}-img.jpg`);
export const keywordsOf = (a) => {
  const out = [];
  const add = (s) => {
    const k = s.trim().toLowerCase();
    if (k && !out.includes(k)) out.push(k);
  };
  a.kw.forEach(add);
  GLOW_PACK.baseKw.forEach(add);
  KIND_KW[a.kind].forEach(add);
  return out.slice(0, 35);
};
export {GLOW_ASSETS, GLOW_PACK};
