import type {Variant} from "../catalog";

/** Shared constants. Every pattern is a seamless 10 s loop: 300 frames @ 30 fps, UHD 3840x2160. */
export const TAU = Math.PI * 2;
export const W = 1920;
export const H = 1080;
export const FPS = 30;
export const DURATION = 300;

export const mod = (a: number, b: number): number => ((a % b) + b) % b;
export const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
export const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
export const smooth = (x: number): number => {
  const k = clamp01(x);
  return k * k * (3 - 2 * k);
};
export const easeIO = (x: number): number => {
  const k = clamp01(x);
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
};
/** Staircase easing: advances by exactly 1 per unit, eased inside each unit. stepEase(p + n) === stepEase(p) + n. */
export const stepEase = (p: number): number => {
  const i = Math.floor(p);
  return i + easeIO(p - i);
};
export const f2 = (n: number): number => Math.round(n * 100) / 100;

/** sin(2π(k·t + phase)). Integer k guarantees wave(1) === wave(0). */
export const wave = (t: number, k = 1, phase = 0): number => Math.sin(TAU * (k * t + phase));
export const wave01 = (t: number, k = 1, phase = 0): number => 0.5 + 0.5 * wave(t, k, phase);

/** Deterministic PRNG (mulberry32). Never call Math.random() in a composition. */
export const mulberry32 = (seed: number): (() => number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const opt = <T extends number | string>(v: Variant, key: string, d: T): T extends number ? number : string => {
  const x = v.o[key];
  return (x === undefined ? d : x) as T extends number ? number : string;
};

/* ---------- colour helpers ---------- */
const parse = (h: string): [number, number, number] => {
  const s = h.replace("#", "");
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
};
const hex2 = (n: number): string => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
export const mixHex = (a: string, b: string, k: number): string => {
  const A = parse(a);
  const B = parse(b);
  return "#" + hex2(lerp(A[0], B[0], k)) + hex2(lerp(A[1], B[1], k)) + hex2(lerp(A[2], B[2], k));
};
/** k in -1..1 : negative darkens toward black, positive lightens toward white. */
export const shade = (h: string, k: number): string => (k < 0 ? mixHex(h, "#000000", -k) : mixHex(h, "#ffffff", k));
/** Cyclic palette lookup. cyc(cols, x + 1) === cyc(cols, x), so it is loop-safe when x moves by whole numbers. */
export const cyc = (cols: string[], x: number): string => {
  const n = cols.length;
  const p = mod(x, 1) * n;
  const i = Math.floor(p) % n;
  return mixHex(cols[i], cols[(i + 1) % n], p - Math.floor(p));
};
export const luminance = (h: string): number => {
  const [r, g, b] = parse(h);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};
