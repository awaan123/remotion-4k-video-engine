import {TAU, f2} from "./core";

export type Pt = [number, number];

export const ptsToStr = (pts: Pt[]): string => pts.map((p) => f2(p[0]) + "," + f2(p[1])).join(" ");

export const regPoly = (n: number, r: number, rot = 0, cx = 0, cy = 0): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = rot + (i * TAU) / n;
    out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return out;
};

/** Star polygon {n/k}: connects every k-th vertex. Returns the closed vertex order. */
export const starPoly = (n: number, k: number, r: number, rot = 0): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = rot + (i * k * TAU) / n;
    out.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  return out;
};

/** Alternating outer/inner radius star outline (n tips). */
export const spikeStar = (n: number, ro: number, ri: number, rot = 0, cx = 0, cy = 0): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i * Math.PI) / n;
    const r = i % 2 === 0 ? ro : ri;
    out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return out;
};

export const polyPath = (pts: Pt[], close = true): string =>
  "M" + pts.map((p) => f2(p[0]) + " " + f2(p[1])).join("L") + (close ? "Z" : "");

/** Annular sector path (angles in radians). */
export const sectorPath = (r0: number, r1: number, a0: number, a1: number): string => {
  const p = (r: number, a: number): string => f2(r * Math.cos(a)) + " " + f2(r * Math.sin(a));
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return "M" + p(r0, a0) + "L" + p(r1, a0) + "A" + f2(r1) + " " + f2(r1) + " 0 " + large + " 1 " + p(r1, a1) +
    "L" + p(r0, a1) + "A" + f2(r0) + " " + f2(r0) + " 0 " + large + " 0 " + p(r0, a0) + "Z";
};
