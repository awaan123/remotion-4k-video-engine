/**
 * Opportunity pack OPP-01: "Warm lantern glow backdrops with copy space".
 * 15 code-made assets: 4 videos, 4 images, 4 designs, 3 vectors. Pure data (no imports) so Node scripts can read it.
 * palette c = [frame metal, glow, glass, sky top, star/bokeh]
 */
export type GlowKind = "video" | "image" | "design" | "vector";

export interface GlowAsset {
  id: string;
  kind: GlowKind;
  scene: string;
  title: string;
  description: string; // marketplace description (one sentence, what is on screen)
  w: number; // logical canvas width
  h: number; // logical canvas height
  px: number; // composition pixel multiplier (video/still base = 2 -> 3840x2160 for 1920x1080)
  bg: string;
  c: string[];
  o: Record<string, number | string>;
  kw: string[]; // asset specific keywords, strongest first
}

export const GLOW_PACK = {
  key: "ramadan-glow",
  folder: "Pack-Ramadan-Lantern-Glow",
  name: "Warm lantern glow backdrops with copy space (Ramadan OPP-01)",
  category: 8,
  baseKw: ["ramadan", "ramadan kareem", "islamic", "muslim holiday", "lantern", "fanous", "warm light", "festive", "middle east", "holiday background"],
};

const GOLD_NAVY = {bg: "#070B22", c: ["#C99A3B", "#FFB347", "#FFD98A", "#141B4D", "#FFF2C7"]};
const EMERALD = {bg: "#04170F", c: ["#B87A2B", "#FFC24D", "#FFE49A", "#0B3B2C", "#E8FFD9"]};
const PURPLE = {bg: "#190B2E", c: ["#D8A38E", "#FF9E7A", "#FFD2B8", "#3A1566", "#FFE6F2"]};
const TEAL = {bg: "#06232A", c: ["#B8683A", "#38D9C8", "#BFFCF4", "#0D4A55", "#D8FFFB"]};
const BURGUNDY = {bg: "#1A0610", c: ["#D4A23C", "#FFAE42", "#FFD27A", "#4A1226", "#FFF0CF"]};
const AMBER = {bg: "#120A06", c: ["#C27A2C", "#FF9A2E", "#FFD08A", "#2A1409", "#FFE6BE"]};
const COPPER_TEAL = {bg: "#06232A", c: ["#B8683A", "#FFC066", "#3DD6D0", "#0D4A55", "#D8FFFB"]};
const MIDNIGHT = {bg: "#060A24", c: ["#D6A63F", "#FFB347", "#FFE49A", "#16206B", "#FFF6D6"]};
const FOREST = {bg: "#052018", c: ["#C9A24B", "#FFD166", "#FFEFB0", "#0F5A3F", "#E8FFD9"]};

export const GLOW_ASSETS: GlowAsset[] = [
  // ---------------------------------- VIDEOS (looping 10 s) ----------------------------------
  {
    id: "GlowVid01", kind: "video", scene: "hero",
    title: "Golden Ramadan Lantern Glowing at Night With Copy Space, Looping 4K Background",
    description: "Seamless looping 4K background of a golden brass Ramadan lantern hanging and glowing on the left over a navy night sky with stars and soft bokeh, with clear space on the right.",
    w: 1920, h: 1080, px: 2, ...GOLD_NAVY, o: {x: 0.27, lh: 0.66, chain: 0.12},
    kw: ["ramadan lantern", "golden lantern", "glowing lantern", "hanging lantern", "copy space", "night sky", "navy blue", "gold", "bokeh", "stars", "brass lantern", "dark background", "atmospheric", "seamless loop", "looping video", "4k", "motion background"],
  },
  {
    id: "GlowVid02", kind: "video", scene: "standing",
    title: "Emerald Green Ramadan Lantern Glowing on a Dark Surface, Vertical 9:16 Loop",
    description: "Seamless looping vertical 4K background of a brass Ramadan lantern glowing on a dark surface with rising sparkles on emerald green, leaving the top of the frame empty.",
    w: 1080, h: 1920, px: 2, ...EMERALD, o: {x: 0.5, lh: 0.4, base: 0.88},
    kw: ["ramadan lantern", "brass lantern", "glowing lantern", "vertical video", "9:16", "emerald green", "copy space", "sparkles", "bokeh", "dark background", "gold", "night", "story background", "seamless loop", "looping video", "4k", "motion background"],
  },
  {
    id: "GlowVid03", kind: "video", scene: "pair",
    title: "Two Rose Gold Ramadan Lanterns Glowing on Purple, Copy Space Left, Looping Background",
    description: "Seamless looping 4K background of two rose gold Ramadan lanterns of different sizes hanging and glowing on the right over a purple night sky with soft bokeh, with open space on the left.",
    w: 1920, h: 1080, px: 2, ...PURPLE, o: {x: 0.74, lh: 0.6, chain: 0.1, cap: "dome"},
    kw: ["ramadan lanterns", "two lanterns", "rose gold", "purple background", "hanging lanterns", "glowing lanterns", "copy space", "night sky", "stars", "bokeh", "dome lantern", "dark background", "seamless loop", "looping video", "4k", "motion background"],
  },
  {
    id: "GlowVid04", kind: "video", scene: "projection",
    title: "Teal Moroccan Lantern Light Pattern on a Wall, Turquoise Glow, Looping 4K Background",
    description: "Seamless looping 4K background of a copper lantern with turquoise glow on the left casting a radiating pattern of arches, diamonds and dots over a dark teal wall, fading to clear space on the right.",
    w: 1920, h: 1080, px: 2, ...TEAL, o: {x: 0.27, cy: 0.5, shapes: "arch,dia,dot", cap: "dome"},
    kw: ["moroccan lantern", "lantern light pattern", "turquoise glow", "teal", "copper lantern", "light projection", "radial pattern", "arches", "diamonds", "dots", "copy space", "dark background", "geometric", "seamless loop", "looping video", "4k", "motion background"],
  },
  // ---------------------------------- IMAGES (JPEG stills) ----------------------------------
  {
    id: "GlowImg01", kind: "image", scene: "hero",
    title: "Golden Ramadan Lantern Hanging at Night, Burgundy Sky, Copy Space Left",
    description: "A golden Ramadan lantern hanging and glowing on the right against a deep burgundy night sky with stars and bokeh, with open space on the left. Digital illustration.",
    w: 1920, h: 1080, px: 2, ...BURGUNDY, o: {x: 0.73, lh: 0.66, chain: 0.12, cap: "dome"},
    kw: ["ramadan lantern", "golden lantern", "hanging lantern", "glowing lantern", "burgundy", "night sky", "copy space", "stars", "bokeh", "gold", "dark background", "illustration", "digital art", "atmospheric"],
  },
  {
    id: "GlowImg02", kind: "image", scene: "standing",
    title: "Standing Brass Ramadan Lantern Glowing on a Dark Surface, Amber Light",
    description: "A brass Ramadan lantern standing on a dark surface and glowing with amber light, with sparkles and bokeh around it and open space on the right. Digital illustration.",
    w: 1920, h: 1080, px: 2, ...AMBER, o: {x: 0.3, lh: 0.58, base: 0.84, arch: "round"},
    kw: ["ramadan lantern", "brass lantern", "standing lantern", "glowing lantern", "amber light", "still life", "copy space", "sparkles", "bokeh", "reflection", "dark background", "illustration", "digital art", "warm glow"],
  },
  {
    id: "GlowImg03", kind: "image", scene: "crescent",
    title: "Crescent Moon and Hanging Lantern in a Midnight Blue Sky, Gold Ramadan Illustration",
    description: "A golden crescent moon with a glowing Ramadan lantern hanging from its tip in a midnight blue starry sky, with clear space below. Digital illustration.",
    w: 1920, h: 1080, px: 2, ...MIDNIGHT, o: {x: 0.7, R: 0.2},
    kw: ["crescent moon", "ramadan lantern", "hanging lantern", "gold crescent", "midnight blue", "night sky", "stars", "copy space", "ramadan illustration", "glowing", "dark background", "illustration", "digital art"],
  },
  {
    id: "GlowImg04", kind: "image", scene: "trio",
    title: "Three Brass Ramadan Lanterns Glowing in a Row, Teal and Copper Night Scene",
    description: "Three brass Ramadan lanterns of different heights glowing in a row on the left of a teal night scene, with sparkles and bokeh and open space on the right. Digital illustration.",
    w: 1920, h: 1080, px: 2, ...COPPER_TEAL, o: {x: 0.32, lh: 0.46, base: 0.84},
    kw: ["ramadan lanterns", "three lanterns", "brass lanterns", "lantern group", "teal", "copper", "glowing lanterns", "copy space", "sparkles", "bokeh", "reflection", "dark background", "illustration", "digital art"],
  },
  // ---------------------------------- DESIGNS (flattened layouts, copy space) ----------------------------------
  {
    id: "GlowDes01", kind: "design", scene: "arch",
    title: "Ramadan Greeting Card Background, Gold Arch Frame With Hanging Lantern, Navy Square",
    description: "A square Ramadan greeting background with a gold pointed arch frame, a hanging lantern, a small crescent and stars at the top, and a large empty area below. Digital illustration.",
    w: 1500, h: 1500, px: 2, ...GOLD_NAVY, o: {},
    kw: ["ramadan greeting card", "arch frame", "gold frame", "hanging lantern", "crescent", "stars", "navy blue", "copy space", "square", "ornamental frame", "illustration", "digital art"],
  },
  {
    id: "GlowDes02", kind: "design", scene: "corner",
    title: "Ramadan Lantern Garland Corner Layout, Emerald Green Portrait Background With Copy Space",
    description: "A portrait Ramadan layout with a gold garland swag and three glowing lanterns across the top on emerald green, leaving most of the frame empty. Digital illustration.",
    w: 1200, h: 1500, px: 2, ...FOREST, o: {},
    kw: ["ramadan garland", "lantern garland", "hanging lanterns", "emerald green", "gold", "portrait", "4:5", "copy space", "festive", "string of lanterns", "illustration", "digital art"],
  },
  {
    id: "GlowDes03", kind: "design", scene: "story",
    title: "Ramadan Story Background, Hanging Lantern and Crescent on Purple, Vertical 9:16 Layout",
    description: "A vertical 9:16 Ramadan background with a small hanging lantern, a crescent moon and stars at the top on purple, with a geometric border at the bottom and a large empty middle. Digital illustration.",
    w: 1080, h: 1920, px: 2, ...PURPLE, o: {},
    kw: ["ramadan background", "vertical", "9:16", "hanging lantern", "crescent moon", "stars", "purple", "rose gold", "copy space", "geometric border", "illustration", "digital art"],
  },
  {
    id: "GlowDes04", kind: "design", scene: "banner",
    title: "Ramadan Banner Background, Lantern Garland Across the Top, Teal and Amber, Wide 16:9",
    description: "A wide Ramadan banner background with a garland of five glowing lanterns across the top on dark teal and amber light, with the lower part left empty. Digital illustration.",
    w: 1920, h: 1080, px: 2, ...COPPER_TEAL, o: {},
    kw: ["ramadan banner", "lantern garland", "hanging lanterns", "teal", "amber", "wide", "16:9", "copy space", "five lanterns", "festive", "illustration", "digital art"],
  },
  // ---------------------------------- VECTORS (SVG, transparent) ----------------------------------
  {
    id: "GlowVec01", kind: "vector", scene: "vecSet",
    title: "Fanous Ramadan Lantern Set, Three Glowing Lanterns, Vector Illustration",
    description: "Vector illustration of three Ramadan lanterns in gold, copper and rose gold with glowing coloured glass windows, on a transparent background.",
    w: 1500, h: 900, px: 1, bg: "#FFFFFF", c: ["#C99A3B", "#FFB347", "#FFD98A", "#141B4D", "#FFF2C7"], o: {art: 5000},
    kw: ["fanous", "ramadan lantern", "lantern set", "three lanterns", "vector", "vector illustration", "transparent background", "gold", "copper", "rose gold", "glowing windows", "isolated", "clipart"],
  },
  {
    id: "GlowVec02", kind: "vector", scene: "vecEmblem",
    title: "Ramadan Crescent Moon and Hanging Lantern Emblem, Gold Circle Badge, Vector",
    description: "Vector emblem of a gold crescent moon with a glowing lantern hanging from its tip and small stars inside a double gold circle, on a transparent background.",
    w: 1000, h: 1000, px: 1, bg: "#FFFFFF", c: ["#C99A3B", "#FFB347", "#FFD98A", "#141B4D", "#FFF2C7"], o: {art: 4000},
    kw: ["crescent moon", "ramadan lantern", "emblem", "badge", "gold circle", "hanging lantern", "stars", "vector", "vector illustration", "transparent background", "ornament", "isolated"],
  },
  {
    id: "GlowVec03", kind: "vector", scene: "vecGarland",
    title: "Ramadan Lantern Garland Border, Seven Hanging Lanterns and Stars, Vector",
    description: "Vector border of a gold garland with seven hanging lanterns of different colours and small stars, on a transparent background.",
    w: 1800, h: 750, px: 1, bg: "#FFFFFF", c: ["#C99A3B", "#FFB347", "#FFD98A", "#141B4D", "#FFF2C7"], o: {art: 6000},
    kw: ["lantern garland", "ramadan garland", "hanging lanterns", "border", "seven lanterns", "stars", "vector", "vector illustration", "transparent background", "festive", "decoration", "isolated"],
  },
];
