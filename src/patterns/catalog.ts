/**
 * Patterns & Textures catalog (Adobe Stock category 8 "Graphic Resources").
 *
 * Pure data + metadata builders. This file intentionally has NO relative imports and only
 * erasable TypeScript syntax, so both the Remotion bundle and plain Node (type stripping) can load it.
 */

export type OptVal = number | string;

export interface Variant {
  n: number; // 1..20 inside the collection
  id: string; // Remotion composition id, also the MP4 file stem
  mode: string; // which geometry engine renders it
  style: string; // human readable style name (used in titles)
  motion: string; // human readable motion word (used in titles)
  colors: string; // human readable colour words (used in titles / keywords)
  tone: "dark" | "light";
  seed: number;
  bg: string;
  c: string[]; // shape / accent colours (3-6 entries)
  o: Record<string, OptVal>; // engine options
  tags: string[]; // variant specific, truthful keywords
}

export interface Collection {
  key: string;
  prefix: string; // composition id prefix
  folder: string; // Remotion Studio folder name (letters, numbers, hyphens)
  name: string;
  category: number; // Adobe Stock category id
  baseTags: string[];
  variants: Variant[];
}

type Spec = [mode: string, style: string, motion: string, colors: string, bg: string, c: string[], o: Record<string, OptVal>, tags: string[]];

const hash = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const lum = (h: string): number => {
  const s = h.replace("#", "");
  const r = parseInt(s.slice(0, 2), 16);
  const g = parseInt(s.slice(2, 4), 16);
  const b = parseInt(s.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};

/** Adobe Stock category 8 = Graphic Resources (backgrounds, textures, patterns). */
const CATEGORY = 8;

const define = (
  meta: {key: string; prefix: string; folder: string; name: string; baseTags: string[]},
  specs: Spec[],
): Collection => ({
  ...meta,
  category: CATEGORY,
  variants: specs.map((s, i) => ({
    n: i + 1,
    id: meta.prefix + String(i + 1).padStart(2, "0"),
    mode: s[0],
    style: s[1],
    motion: s[2],
    colors: s[3],
    tone: lum(s[4]) < 0.45 ? "dark" : "light",
    seed: (hash(meta.prefix) + (i + 1) * 7919) >>> 0,
    bg: s[4],
    c: s[5],
    o: s[6],
    tags: s[7],
  })),
});

/* ===================================================================================
 * 1. Memphis, Bauhaus and Art Deco motion patterns
 * =================================================================================== */
export const MEMPHIS_BAUHAUS_DECO: Collection = define(
  {
    key: "memphis-bauhaus-deco",
    prefix: "MemphisBauhausDeco",
    folder: "Patterns-Memphis-Bauhaus-Deco",
    name: "Memphis, Bauhaus and Art Deco Motion Patterns",
    baseTags: ["geometric", "pattern", "retro", "vintage", "decorative", "graphic design", "shapes", "design", "modern art", "stylish"],
  },
  [
    // ---- Memphis (6)
    ["memphis", "Memphis Confetti Pattern", "Drifting", "Pink Teal Yellow", "#FFF4E0", ["#FF4F9A", "#14C6B8", "#FFD23F", "#2B2D6E", "#FF7A3D"],
      {shapes: "circle,tri,squiggle,zig,plus,dots", count: 46, motion: "drift", dots: 1}, ["memphis", "memphis design", "confetti", "squiggle", "zigzag", "triangles", "playful", "fun", "80s", "90s", "party"]],
    ["memphis", "Memphis Pop Shapes", "Floating", "Black White Red Blue", "#F7F7F2", ["#111111", "#E5322D", "#1F5BFF", "#FFC400", "#FFFFFF"],
      {shapes: "ring,half,zig,bars,sq,dia", count: 40, motion: "bob"}, ["memphis", "pop art", "bold", "stripes", "half circle", "diamond", "postmodern", "playful", "graphic"]],
    ["memphis", "Neon Memphis Pattern", "Spinning", "Neon Pink Cyan Lime", "#12082B", ["#FF2E97", "#2EF2FF", "#C6FF3D", "#8A5CFF", "#FFF23D"],
      {shapes: "plus,tri,circle,squiggle,arc,dots", count: 44, motion: "spin"}, ["memphis", "neon", "synthwave", "arcade", "retro", "80s", "glowing", "vibrant", "cross", "plus signs"]],
    ["memphis", "Pastel Memphis Shapes", "Diagonal", "Pastel Mint Peach Lilac", "#FDF1F5", ["#9ADBC9", "#FFB6A3", "#C3B1F5", "#FFE08A", "#7FB2F0"],
      {shapes: "circle,half,tri,squiggle,dots,sq", count: 42, motion: "diag"}, ["memphis", "pastel", "soft", "cute", "kids", "playful", "mint", "peach", "lilac", "confetti"]],
    ["memphis", "Retro Sunset Memphis Pattern", "Floating", "Orange Purple Teal", "#2A1745", ["#FF6B35", "#F7B32B", "#2EC4B6", "#E71D6F", "#F4F1DE"],
      {shapes: "tri,zig,ring,squiggle,bars,plus", count: 44, motion: "bob"}, ["memphis", "sunset", "retro", "vintage", "orange", "purple", "teal", "zigzag", "triangles", "80s"]],
    ["memphis", "Memphis Geometric Pattern", "Drifting", "Teal Yellow Coral White", "#0E7C86", ["#FFD166", "#EF476F", "#FFFFFF", "#06D6A0", "#073B4C"],
      {shapes: "circle,squiggle,zig,dots,half,dia", count: 48, motion: "drift"}, ["memphis", "teal", "coral", "yellow", "squiggle", "dots", "half circles", "diamonds", "playful", "bold"]],
    // ---- Bauhaus (6)
    ["bauhaus", "Bauhaus Primary Geometric Grid", "Flipping", "Red Blue Yellow Black", "#F1E9D8", ["#D62828", "#1D4E9F", "#F2B705", "#151515", "#F1E9D8"],
      {cell: 120, motion: "flip", delay: "diag"}, ["bauhaus", "primary colors", "modernist", "quarter circles", "triangles", "grid", "tiles"]],
    ["bauhaus", "Bauhaus Circles and Triangles", "Pulsing", "Teal Orange Cream", "#F5EBDD", ["#0F6E7B", "#E86A33", "#1B1B1B", "#F3B33D", "#F5EBDD"],
      {cell: 108, motion: "wave"}, ["bauhaus", "circles", "triangles", "tiles", "mosaic", "teal", "orange", "mid century", "modernist", "grid"]],
    ["bauhaus", "Dark Bauhaus Modular Grid", "Sliding", "Black Gold Ivory", "#101114", ["#E4B84D", "#F2EDE3", "#B03A2E", "#3B6E8F", "#1B1C20"],
      {cell: 135, motion: "slide"}, ["bauhaus", "modular", "gold", "black", "ivory", "premium", "luxury", "sliding tiles", "grid"]],
    ["bauhaus", "Pastel Bauhaus Shapes", "Flipping", "Sage Blush Navy", "#F7F1EA", ["#8FB39A", "#EFA9A0", "#25314F", "#F2C879", "#F7F1EA"],
      {cell: 96, motion: "flip", delay: "hash"}, ["bauhaus", "pastel", "sage green", "blush pink", "navy", "soft", "minimal", "quarter circles", "tiles"]],
    ["bauhaus", "Swiss Bauhaus Quarter Circles", "Sliding", "Black White Red", "#FFFFFF", ["#121212", "#E10600", "#FFFFFF", "#121212", "#F2F2F2"],
      {cell: 120, motion: "slide"}, ["bauhaus", "swiss design", "black and white", "red", "quarter circles", "minimalist", "bold", "monochrome", "modernism"]],
    ["bauhaus", "Mid Century Bauhaus Mosaic", "Pulsing", "Mustard Olive Brick", "#EFE6D0", ["#C98B1B", "#6B7A2B", "#A8432A", "#2F4858", "#EFE6D0"],
      {cell: 90, motion: "wave"}, ["bauhaus", "mid century modern", "mustard", "olive green", "brick red", "mosaic", "earth tones", "retro", "1950s", "tiles"]],
    // ---- Art Deco (8)
    ["deco-fan", "Art Deco Gold Fan Pattern", "Scrolling", "Gold Navy", "#0B1230", ["#D4AF37", "#16224F", "#F1D77A", "#0B1230", "#8E6F1E"],
      {cell: 160, rings: 5, motion: "scroll"}, ["art deco", "gold", "navy blue", "fan", "scallop", "1920s", "gatsby", "luxury", "elegant", "metallic"]],
    ["deco-fan", "Emerald Art Deco Fan Pattern", "Shimmering", "Emerald Gold", "#06261F", ["#C9A24B", "#0E4B3D", "#E8D28B", "#06261F", "#127A62"],
      {cell: 140, rings: 6, motion: "shimmer"}, ["art deco", "emerald green", "gold", "fan", "shimmer", "gatsby", "roaring twenties", "luxury", "elegant", "jewel tones"]],
    ["deco-sunburst", "Art Deco Gold Sunburst Rays", "Rotating", "Gold Black", "#0C0C0F", ["#D9B44A", "#1A1A1F", "#F5E2A1", "#0C0C0F", "#8C6B1F"],
      {rays: 48, rings: 6, motion: "rotate"}, ["art deco", "sunburst", "rays", "gold", "black", "radial", "rotating", "gatsby", "luxury", "ornate"]],
    ["deco-sunburst", "Rose Gold Deco Sunburst", "Pulsing", "Rose Gold Plum", "#2A0F2B", ["#E8A598", "#4A1B4B", "#F7D1C6", "#2A0F2B", "#B76E79"],
      {rays: 36, rings: 7, motion: "pulse"}, ["art deco", "sunburst", "rose gold", "plum", "purple", "radial", "elegant", "glamour"]],
    ["deco-chevron", "Art Deco Chevron Stripes", "Scrolling", "Gold Black Cream", "#111111", ["#D4AF37", "#F3E9D2", "#8A6D1D", "#111111", "#C9A227"],
      {period: 70, m: 3, motion: "up", teeth: 4}, ["art deco", "chevron", "stripes", "zigzag", "gold", "black", "cream", "scrolling", "luxury", "lines"]],
    ["deco-chevron", "Teal Deco Zigzag Chevron", "Descending", "Teal Silver Gold", "#07313A", ["#2BB5A6", "#CFD8DC", "#D9B44A", "#07313A", "#0F5C66"],
      {period: 84, m: 3, motion: "down", teeth: 3, mirror: 1}, ["art deco", "chevron", "zigzag", "teal", "silver", "gold", "diamond", "lines", "geometric"]],
    ["deco-lattice", "Art Deco Diamond Lattice", "Shimmering", "Gold Midnight Blue", "#0A1128", ["#D8B65A", "#F3E3A8", "#1B2A5C", "#0A1128", "#9A7B2C"],
      {dx: 130, dy: 200}, ["art deco", "diamond", "lattice", "trellis", "gold", "midnight blue", "shimmer", "luxury", "ornament", "gatsby"]],
    ["deco-lattice", "Black Gold Deco Trellis", "Glinting", "Black Gold Silver", "#0B0B0B", ["#C9A227", "#E9E9E9", "#2A2A2A", "#0B0B0B", "#8F7420"],
      {dx: 104, dy: 170}, ["art deco", "trellis", "lattice", "black", "gold", "silver", "glint", "luxury", "premium", "elegant"]],
  ],
);

export const COLLECTIONS: Collection[] = [
  MEMPHIS_BAUHAUS_DECO,
];

/* ---------------------------------- metadata ---------------------------------- */

const GENERIC_TAGS = [
  "seamless loop", "loop", "looping", "background", "backdrop", "motion graphics", "animation", "animated",
  "4k", "uhd", "video background", "copy space", "wallpaper", "led screen", "event visuals",
  "presentation background", "stage background", "screensaver", "vj loop", "website background",
  "intro background", "abstract", "digital art", "creative", "texture", "motion background",
  "title background", "ambient", "endless", "continuous", "hypnotic",
];

export const titleOf = (v: Variant): string => {
  const seen = new Set<string>();
  const words = (v.colors + " " + v.style + " " + v.motion).split(" ").filter((w) => {
    const k = w.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return words.join(" ") + " Loop 4K";
};
export const filenameOf = (v: Variant): string => v.id + ".mp4";

/** Exactly 49 unique, lower-case keywords, most specific first. */
export const keywordsOf = (col: Collection, v: Variant): string[] => {
  const out: string[] = [];
  const add = (s: string): void => {
    const k = s.trim().toLowerCase();
    if (k && !out.includes(k)) out.push(k);
  };
  v.tags.forEach(add);
  v.colors.split(" ").forEach(add);
  v.style.split(" ").filter((w) => !["and", "the", "of"].includes(w.toLowerCase())).forEach(add);
  add(v.style);
  add(v.motion);
  add(v.tone === "dark" ? "dark background" : "light background");
  col.baseTags.forEach(add);
  GENERIC_TAGS.forEach(add);
  return out.slice(0, 49);
};
