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
    ["bauhaus", "Bauhaus Geometric Grid", "Flipping", "Red Blue Yellow Black", "#F1E9D8", ["#D62828", "#1D4E9F", "#F2B705", "#151515", "#F1E9D8"],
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

/* ===================================================================================
 * 2. Islamic and Moroccan geometric tiling (pure geometry, no calligraphy, no text)
 * =================================================================================== */
export const ISLAMIC_MOROCCAN: Collection = define(
  {
    key: "islamic-moroccan",
    prefix: "IslamicMoroccan",
    folder: "Patterns-Islamic-Moroccan-Tiling",
    name: "Islamic and Moroccan Geometric Tiling",
    baseTags: ["geometric", "pattern", "islamic pattern", "islamic geometric", "tiling", "tessellation", "ornamental", "oriental", "mosaic", "tile", "star", "decorative"],
  },
  [
    // ---- circle lattices (3)
    ["circle-lattice", "Islamic Flower Lattice", "Flowing", "Gold Turquoise Navy", "#07203A", ["#D8B65A", "#33C7C0", "#F3E3A8", "#0B3558", "#1B6F8A"],
      {lat: "hex", r: 150, motion: "flow"}, ["flower of life", "overlapping circles", "sacred geometry", "lattice", "gold", "turquoise", "navy blue", "interlaced", "flowing light"]],
    ["circle-lattice", "Quatrefoil Circle Weave Pattern", "Glowing", "Emerald Gold", "#06251E", ["#E2C06A", "#1DB58A", "#F6E7B5", "#0A3D31", "#0F7F62"],
      {lat: "sq", r: 170, motion: "wave"}, ["quatrefoil", "circle weave", "interlace", "emerald green", "gold", "glow", "lattice", "jewel tones", "ornamental"]],
    ["circle-lattice", "Ruby Gold Interlaced Circles", "Flowing", "Ruby Gold Ivory", "#2B0A12", ["#E6C36A", "#C23B52", "#F6E8C8", "#3A0F1B", "#8E2A41"],
      {lat: "hex", r: 130, motion: "flow"}, ["interlaced circles", "ruby red", "gold", "ivory", "lattice", "elegant", "luxury", "royal", "overlapping circles"]],
    // ---- eight point star grids (4)
    ["khatam", "Eight Point Star Tile Pattern", "Spinning", "Gold Navy", "#0A1B3D", ["#D6B25E", "#12306B", "#F2DFA3", "#0A1B3D", "#2A5CAA"],
      {s: 240, motion: "spin", fill: 0}, ["eight point star", "octagram", "khatam", "star tiles", "gold", "navy blue", "rotating", "royal", "traditional"]],
    ["khatam", "Moroccan Zellige Mosaic", "Color Cycling", "Cobalt Saffron Emerald", "#F4EBDD", ["#1E4FA3", "#0E8A5F", "#E8A317", "#C4512F", "#FFFFFF"],
      {s: 200, motion: "mosaic", fill: 1}, ["zellige", "moroccan tile", "mosaic", "eight point star", "cobalt blue", "emerald", "saffron", "terracotta", "ceramic"]],
    ["khatam", "Neon Turquoise Star Tessellation", "Tracing", "Turquoise Magenta Violet", "#06101C", ["#2DE2E6", "#FF3EA5", "#9B5CFF", "#06101C", "#F5F7FF"],
      {s: 230, motion: "trace", fill: 0}, ["neon", "eight point star", "tessellation", "glowing lines", "futuristic", "cyber", "turquoise", "magenta", "line art"]],
    ["khatam", "Terracotta Eight Point Star Tiles", "Pulsing", "Terracotta Teal Sand", "#EAD9BE", ["#B5482B", "#1F7A7A", "#E3B04B", "#4A2C1A", "#F6ECD8"],
      {s: 210, motion: "pulse", fill: 1}, ["terracotta", "eight point star", "tiles", "sand", "teal", "earthy", "handmade", "moroccan", "ceramic"]],
    // ---- moroccan ogee trellis (3)
    ["ogee", "Moroccan Trellis Ogee Pattern", "Scrolling", "Cobalt Blue White", "#F3F1EA", ["#1F4FB4", "#FFFFFF", "#7FA3E8", "#163A86", "#F3F1EA"],
      {w: 220, h: 320, motion: "scroll", fill: 0}, ["moroccan trellis", "ogee", "lattice", "cobalt blue", "white", "scrolling", "interior design", "textile", "wallpaper"]],
    ["ogee", "Gold Moroccan Lattice Pattern", "Glowing", "Gold Charcoal", "#17181C", ["#CDA349", "#2A2C33", "#F0D58A", "#17181C", "#8D6E2B"],
      {w: 200, h: 300, motion: "glow", fill: 0}, ["moroccan lattice", "ogee", "trellis", "gold", "charcoal", "luxury", "glowing", "elegant", "premium"]],
    ["ogee", "Moroccan Tile Trellis", "Color Cycling", "Emerald Teal Coral", "#0B3B3A", ["#14B8A6", "#F4A261", "#E76F51", "#0B3B3A", "#F6E7CB"],
      {w: 230, h: 330, motion: "cycle", fill: 1}, ["moroccan tile", "trellis", "ogee", "emerald", "teal", "coral", "color cycling", "mosaic", "vibrant"]],
    // ---- hexagram lattices (2)
    ["hexagram", "Six Point Star Lattice Pattern", "Rotating", "Gold Midnight Blue", "#0B1030", ["#D9B44A", "#1B2A6B", "#F4E3A6", "#0B1030", "#5C6FD1"],
      {R: 104, motion: "rotate", fill: 0}, ["hexagram", "six point star", "star lattice", "gold", "midnight blue", "rotating", "hexagon", "geometric", "ornament"]],
    ["hexagram", "Turquoise Hexagram Mosaic", "Color Cycling", "Turquoise Coral Cream", "#F7EFE0", ["#1AA6A6", "#F26A5B", "#F3C969", "#1E3A5F", "#F7EFE0"],
      {R: 92, motion: "cycle", fill: 1}, ["hexagram", "six point star", "mosaic", "turquoise", "coral", "cream", "tiles", "color cycling", "hexagon"]],
    // ---- rosettes (4)
    ["rosette", "Islamic Star Rosette Pattern", "Counter Rotating", "Gold Teal Navy", "#071A33", ["#D8B65A", "#2FB8B0", "#F3E3A8", "#071A33", "#145C86"],
      {sets: "16:7,12:5,8:3", grid: 1}, ["rosette", "star polygon", "medallion", "mandala", "gold", "teal", "navy blue", "counter rotating", "symmetry"]],
    ["rosette", "Geometric Rosette Tile Grid", "Counter Rotating", "Emerald Gold Ivory", "#052B22", ["#DDBB62", "#1FAE86", "#F5E8BE", "#052B22", "#0D6B52"],
      {sets: "12:5,8:3,6:2", grid: 3}, ["rosette", "tile grid", "star polygons", "emerald green", "gold", "ivory", "symmetry", "ornamental", "rotating"]],
    ["rosette", "Sixteen Point Star Medallion", "Glowing", "Ruby Gold Cream", "#240812", ["#E7C36B", "#C2334D", "#F7E9CC", "#240812", "#8F1D36"],
      {sets: "16:5,16:7,8:3", grid: 1}, ["sixteen point star", "medallion", "rosette", "ruby red", "gold", "cream", "glow", "ornate", "royal"]],
    ["rosette", "Blue and White Star Rosette Tiles", "Counter Rotating", "Blue White", "#F5F7FA", ["#1D4ED8", "#0B2A6F", "#93B5F5", "#FFFFFF", "#3B82F6"],
      {sets: "12:5,10:3,8:3", grid: 3}, ["blue and white", "rosette", "porcelain", "delft blue", "tiles", "star polygons", "clean", "counter rotating", "geometric"]],
    // ---- octagon lattices (4)
    ["mashrabiya", "Octagon Lattice Screen Pattern", "Light Sweeping", "Gold Brown Cream", "#1B1008", ["#D6A94B", "#5A3A1B", "#F3E0B5", "#1B1008", "#8B5E2C"],
      {a: 120, motion: "sweep", fill: 0}, ["mashrabiya", "lattice screen", "octagon", "wood lattice", "gold", "brown", "cream", "light sweep", "architecture"]],
    ["mashrabiya", "Islamic Octagon Star Tile Pattern", "Spinning", "Teal Gold Navy", "#082B3A", ["#E1BC63", "#0F6B7A", "#F2E1A9", "#082B3A", "#2B9CAD"],
      {a: 104, motion: "spin", fill: 0}, ["octagon", "star tile", "islamic tile", "teal", "gold", "navy", "spinning", "ornamental"]],
    ["mashrabiya", "Moroccan Octagon Tile Mosaic", "Color Cycling", "Blue Orange Cream", "#F4ECDD", ["#1C5FB8", "#E4872A", "#F4ECDD", "#2A2A2A", "#2FA37B"],
      {a: 112, motion: "cycle", fill: 1}, ["moroccan tile", "octagon", "mosaic", "blue", "orange", "cream", "color cycling", "ceramic", "square and octagon"]],
    ["mashrabiya", "Neon Octagon Grid Pattern", "Pulsing", "Magenta Cyan Violet", "#08060F", ["#FF3DA8", "#34E3F2", "#8B5CFF", "#08060F", "#F5F5FF"],
      {a: 96, motion: "pulse", fill: 0}, ["neon", "octagon grid", "magenta", "cyan", "violet", "pulsing", "futuristic", "tech", "glowing"]],
  ],
);

export const COLLECTIONS: Collection[] = [
  MEMPHIS_BAUHAUS_DECO,
  ISLAMIC_MOROCCAN,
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
  const styleWords = new Set(v.style.toLowerCase().split(" "));
  const colors = v.colors.split(" ").filter((w) => !styleWords.has(w.toLowerCase())).join(" ");
  return v.style + " Background, " + (colors ? colors + ", " : "") + "4K Loop";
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

/* ------------------------------ still image metadata ------------------------------ */

const MOTION_WORDS = /(scroll|rotat|spinn|flow|puls|glint|shimmer|sweep|cycl|flip|slid|drift|float|tracing|moving|counter|loop|anim|endless|continuous|hypnotic|motion)/i;
const IMAGE_GENERIC = [
  "background", "backdrop", "wallpaper", "abstract", "pattern", "design", "graphic", "illustration", "digital art",
  "decorative", "texture", "creative", "modern", "artwork", "poster background", "website background",
  "presentation background", "desktop wallpaper", "high resolution", "4k", "template", "print", "ornament",
  "geometric background", "wall art", "digital paper", "surface design", "banner background", "cover design",
  "contemporary", "scrapbook paper", "gift wrap", "packaging design", "social media background", "branding background", "stationery", "fashion print",
];

export const imageFilenameOf = (v: Variant): string => v.id + "-img.jpg";

export const imageTitleOf = (v: Variant): string => {
  const styleWords = new Set(v.style.toLowerCase().split(" "));
  const colors = v.colors.split(" ").filter((w) => !styleWords.has(w.toLowerCase())).join(" ");
  return v.style + " Background" + (colors ? ", " + colors : "");
};

/** 49 unique keywords for a still: no motion / loop / animation words. */
export const imageKeywordsOf = (col: Collection, v: Variant): string[] => {
  const out: string[] = [];
  const add = (s: string): void => {
    const k = s.trim().toLowerCase();
    if (k && !MOTION_WORDS.test(k) && !out.includes(k)) out.push(k);
  };
  v.tags.forEach(add);
  v.colors.split(" ").forEach(add);
  v.style.split(" ").filter((w) => !["and", "the", "of"].includes(w.toLowerCase())).forEach(add);
  add(v.style);
  add(v.tone === "dark" ? "dark background" : "light background");
  col.baseTags.forEach(add);
  IMAGE_GENERIC.forEach(add);
  return out.slice(0, 49);
};
