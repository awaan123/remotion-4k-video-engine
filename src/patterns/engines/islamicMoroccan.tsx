import React from "react";
import type {Variant} from "../catalog";
import {H, W, cyc, f2, mod, mulberry32, opt, shade, wave, wave01} from "../lib/core";
import {ptsToStr, regPoly, spikeStar, starPoly} from "../lib/geom";

const DEG = Math.PI / 180;

/* ---------- overlapping circle lattices (flower-of-life / quatrefoil weave) ---------- */
const circleLattice = (v: Variant, t: number): React.ReactNode => {
  const r = opt(v, "r", 96);
  const lat = String(opt(v, "lat", "hex"));
  const motion = String(opt(v, "motion", "flow"));
  const [gold, teal, light, deep] = v.c;
  const dy = lat === "hex" ? (r * Math.sqrt(3)) / 2 : r;
  const cols = Math.ceil(W / r) + 3;
  const rows = Math.ceil(H / dy) + 3;
  const nodes: React.ReactNode[] = [];
  const rnd = mulberry32(v.seed);
  for (let j = -1; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      const x = i * r + (lat === "hex" ? mod(j, 2) * (r / 2) : 0) - r / 2;
      const y = j * dy;
      const ph = Math.floor(rnd() * 4) / 4;
      const col = cyc([gold, teal, light], (x + y) / 1900 - t);
      nodes.push(<circle key={"u" + i + "_" + j} cx={f2(x)} cy={f2(y)} r={r} fill="none" stroke={deep} strokeWidth={11} />);
      nodes.push(<circle key={"c" + i + "_" + j} cx={f2(x)} cy={f2(y)} r={r} fill="none" stroke={col} strokeWidth={3.6} strokeOpacity={0.95} />);
      nodes.push(
        <circle key={"d" + i + "_" + j} cx={f2(x)} cy={f2(y)} r={r} fill="none" stroke={light} strokeWidth={6} pathLength={100}
          strokeDasharray="7 43" strokeDashoffset={f2(-50 * (t * (motion === "flow" ? 1 : 0) + ph))} strokeLinecap="round" strokeOpacity={0.85} />,
      );
      if (motion !== "flow") {
        const g = wave01(t, 1, -(x + y) / 1700);
        nodes.push(<circle key={"g" + i + "_" + j} cx={f2(x)} cy={f2(y)} r={5 + 5 * g} fill={light} fillOpacity={0.3 + 0.7 * g} />);
      }
    }
  }
  return <>{nodes}</>;
};

/* ---------- khatam: 8-point star grid (zellige mosaic or gold-line tiles) ---------- */
const khatam = (v: Variant, t: number): React.ReactNode => {
  const s = opt(v, "s", 240);
  const motion = String(opt(v, "motion", "spin"));
  const filled = opt(v, "fill", 0) === 1;
  const [c0, c1, c2, c3, c4] = v.c;
  const R = s / 2;
  const ri = R * 0.765;
  const cols = Math.ceil(W / s) + 3;
  const rows = Math.ceil(H / s) + 3;
  const outline = spikeStar(8, R, ri, 0);
  const inner = (rot: number): string => ptsToStr(spikeStar(8, R * 0.56, R * 0.32, rot));
  const cross = ptsToStr(spikeStar(4, R * 0.42, R * 0.13, Math.PI / 4));
  const nodes: React.ReactNode[] = [];
  const palette = [c0, c1, c2, c3];
  for (let j = -1; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      const cx = W / 2 + (i - Math.floor(cols / 2)) * s;
      const cy = H / 2 + (j - Math.floor(rows / 2)) * s;
      const gx = cx + R;
      const gy = cy + R;
      nodes.push(<polygon key={"x" + i + "_" + j} points={cross} transform={"translate(" + f2(gx) + " " + f2(gy) + ")"} fill={filled ? c3 : c0} fillOpacity={filled ? 1 : 0.18} />);
    }
  }
  for (let j = -1; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      const cx = W / 2 + (i - Math.floor(cols / 2)) * s;
      const cy = H / 2 + (j - Math.floor(rows / 2)) * s;
      const dir = (i + j) % 2 === 0 ? 1 : -1;
      const sc = motion === "pulse" ? 0.86 + 0.14 * wave01(t, 1, -(i + j) / 9) : 1;
      const fillA = filled ? (motion === "mosaic" ? cyc(palette, (i * 0.11 + j * 0.17) + t) : palette[mod(i * 2 + j * 3, 3)]) : c1;
      const fillB = filled ? (motion === "mosaic" ? cyc(palette, (i * 0.11 + j * 0.17) + t + 0.5) : palette[mod(i + j * 2 + 1, 3)]) : c3;
      const rotInner = motion === "spin" ? dir * 45 * t * DEG : 0;
      nodes.push(
        <g key={"s" + i + "_" + j} transform={"translate(" + f2(cx) + " " + f2(cy) + ") scale(" + f2(sc) + ")"}>
          <polygon points={ptsToStr(outline)} fill={fillA} stroke={filled ? c4 : c0} strokeWidth={filled ? 5 : 5.5} strokeLinejoin="miter" />
          <polygon points={inner(rotInner)} fill={fillB} stroke={filled ? c4 : c2} strokeWidth={3} />
          <circle r={R * 0.11} fill={filled ? c4 : c0} />
          {motion === "trace" ? (
            <polygon points={ptsToStr(outline)} fill="none" stroke={c4} strokeWidth={4.5} pathLength={100} strokeDasharray="9 41"
              strokeDashoffset={f2(-50 * dir * t)} strokeLinecap="round" />
          ) : null}
        </g>,
      );
    }
  }
  return <>{nodes}</>;
};

/* ---------- Moroccan trellis (ogee lattice) ---------- */
const ogee = (v: Variant, t: number): React.ReactNode => {
  const w = opt(v, "w", 220);
  const h = opt(v, "h", 320);
  const motion = String(opt(v, "motion", "scroll"));
  const filled = opt(v, "fill", 0) === 1;
  const [c0, c1, c2, c3, c4] = v.c;
  const hw = w / 2;
  const hh = h / 2;
  const k1 = 0.2;
  const k2 = 0.56;
  const path = (sc: number): string => {
    const a = hw * sc;
    const b = hh * sc;
    return (
      "M0 " + f2(-b) +
      "C" + f2(k1 * a) + " " + f2(-b + k2 * b) + " " + f2((1 - k1) * a) + " " + f2(-k2 * b) + " " + f2(a) + " 0" +
      "C" + f2((1 - k1) * a) + " " + f2(k2 * b) + " " + f2(k1 * a) + " " + f2(b - k2 * b) + " 0 " + f2(b) +
      "C" + f2(-k1 * a) + " " + f2(b - k2 * b) + " " + f2(-(1 - k1) * a) + " " + f2(k2 * b) + " " + f2(-a) + " 0" +
      "C" + f2(-(1 - k1) * a) + " " + f2(-k2 * b) + " " + f2(-k1 * a) + " " + f2(-b + k2 * b) + " 0 " + f2(-b) + "Z"
    );
  };
  const oy = motion === "scroll" ? h * t : 0;
  const nodes: React.ReactNode[] = [];
  const iN = Math.ceil(W / hw) + 3;
  const jN = Math.ceil(H / hh) + 5;
  for (let j = -3; j < jN; j++) {
    for (let i = -2; i < iN; i++) {
      if (mod(i + j, 2) !== 0) continue;
      const x = i * hw;
      const y = j * hh + oy;
      const ph = -(x + y) / 1700;
      const glow = motion === "glow" ? wave01(t, 1, ph) : 0.4;
      const fill = filled
        ? motion === "cycle"
          ? cyc([c0, c1, c2], (x / W) * 0.8 + (y / H) * 0.5 + t)
          : cyc([c0, c1, c2], mod(i * 0.21 + j * 0.13, 1))
        : "none";
      nodes.push(
        <g key={i + "_" + j} transform={"translate(" + f2(x) + " " + f2(y) + ")"}>
          <path d={path(1)} fill={fill} stroke={filled ? c4 : c0} strokeWidth={filled ? 6 : 5} strokeLinejoin="round" strokeOpacity={filled ? 1 : 0.55 + 0.45 * glow} />
          <path d={path(0.7)} fill="none" stroke={filled ? c3 : c2} strokeWidth={2.6} strokeOpacity={filled ? 0.55 : 0.3 + 0.7 * glow} />
          <polygon points={ptsToStr(spikeStar(8, 20, 9, 0))} fill={filled ? c4 : c0} fillOpacity={filled ? 0.9 : 0.35 + 0.65 * glow} />
        </g>,
      );
    }
  }
  return <>{nodes}</>;
};

/* ---------- hexagram (six point star) lattice ---------- */
const hexagram = (v: Variant, t: number): React.ReactNode => {
  const R = opt(v, "R", 104);
  const motion = String(opt(v, "motion", "rotate"));
  const filled = opt(v, "fill", 0) === 1;
  const [c0, c1, c2, c3, c4] = v.c;
  const dy = R * Math.sqrt(3);
  const cols = Math.ceil(W / (2 * R)) + 3;
  const rows = Math.ceil(H / dy) + 3;
  const star = spikeStar(6, R, R / Math.sqrt(3), 0);
  const hex = regPoly(6, R * 0.5, Math.PI / 6);
  const nodes: React.ReactNode[] = [];
  for (let j = -1; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      const x = i * 2 * R + mod(j, 2) * R;
      const y = j * dy;
      const rot = motion === "rotate" ? 60 * t : 0;
      const fill = filled ? cyc([c0, c1, c2], (x + y) / 1800 + (motion === "cycle" ? t : 0)) : c1;
      nodes.push(
        <g key={i + "_" + j} transform={"translate(" + f2(x) + " " + f2(y) + ")"}>
          <g transform={"rotate(" + f2(rot) + ")"}>
            <polygon points={ptsToStr(star)} fill={fill} stroke={filled ? c4 : c0} strokeWidth={filled ? 5 : 4.5} strokeLinejoin="miter" />
          </g>
          <g transform={"rotate(" + f2(-rot * 2) + ")"}>
            <polygon points={ptsToStr(hex)} fill={filled ? c3 : c3} stroke={filled ? c4 : c2} strokeWidth={3} />
          </g>
          <circle r={R * 0.1} fill={filled ? c4 : c0} />
        </g>,
      );
    }
  }
  return <>{nodes}</>;
};

/* ---------- star-polygon rosettes ---------- */
const rosette = (v: Variant, t: number): React.ReactNode => {
  const sets = String(opt(v, "sets", "16:7,12:5,8:3"))
    .split(",")
    .map((p) => p.split(":").map(Number));
  const grid = opt(v, "grid", 1);
  const [c0, c1, c2, c3, c4] = v.c;
  const centers: {x: number; y: number; r: number; dir: number}[] = [];
  if (grid === 1) centers.push({x: W / 2, y: H / 2, r: 540, dir: 1});
  else
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 3; i++) centers.push({x: (W / 3) * (i + 0.5), y: (H / 2) * (j + 0.5), r: 296, dir: (i + j) % 2 === 0 ? 1 : -1});
  const nodes: React.ReactNode[] = [];
  if (grid === 1) {
    // faint polar lattice fills the corners
    const spokes: string[] = [];
    for (let i = 0; i < 48; i++) spokes.push("M0 0L" + f2(1300 * Math.cos((i * Math.PI) / 24)) + " " + f2(1300 * Math.sin((i * Math.PI) / 24)));
    nodes.push(<path key="sp" d={spokes.join("")} stroke={c0} strokeOpacity={0.12} strokeWidth={1.4} transform={"translate(" + W / 2 + " " + H / 2 + ")"} />);
    for (let k = 0; k < 8; k++) nodes.push(<circle key={"gc" + k} cx={W / 2} cy={H / 2} r={560 + k * 90} fill="none" stroke={c0} strokeOpacity={0.14} strokeWidth={1.6} />);
    for (let k = 0; k < 36; k++) {
      const a = (k * Math.PI) / 18 + t * (Math.PI / 18);
      nodes.push(<polygon key={"os" + k} points={ptsToStr(spikeStar(8, 30, 13, a + (Math.PI / 4) * t, W / 2 + 640 * Math.cos(a), H / 2 + 640 * Math.sin(a)))} fill={c2} fillOpacity={0.5} />);
    }
  }
  centers.forEach((c, ci) => {
    sets.forEach(([n, k], idx) => {
      const breathe = 1 + 0.02 * wave(t, 1, -idx * 0.18);
      const rr = c.r * (1 - idx * 0.2) * breathe;
      const glow = wave01(t, 1, -idx * 0.2 - ci * 0.05);
      const col = idx % 2 === 0 ? c0 : c1;
      nodes.push(
        <g key={"r" + ci + "_" + idx} transform={"translate(" + f2(c.x) + " " + f2(c.y) + ")"}>
          <polygon points={ptsToStr(starPoly(n, k, rr, -Math.PI / 2))} fill={cyc([c1, c4, c0], idx / 3 + ci * 0.1)} fillOpacity={0.1 + 0.2 * glow} stroke={col} strokeWidth={c.r > 400 ? 4 : 3} strokeOpacity={0.5 + 0.5 * glow} strokeLinejoin="round" />
          <circle r={rr * 0.985} fill="none" stroke={c2} strokeOpacity={0.25 + 0.2 * glow} strokeWidth={1.8} />
        </g>,
      );
    });
    const rr = c.r * 0.34;
    nodes.push(
      <g key={"m" + ci} transform={"translate(" + f2(c.x) + " " + f2(c.y) + ")"}>
        <polygon points={ptsToStr(spikeStar(sets[0][0] / 2, rr, rr * 0.55, c.dir * (360 / sets[0][0]) * 2 * t * DEG))} fill={c3} stroke={c0} strokeWidth={3} />
        <circle r={rr * 0.24} fill={c0} />
        <circle r={rr * 0.1} fill={c3} />
      </g>,
    );
  });
  return <>{nodes}</>;
};

/* ---------- octagon & square lattice (mashrabiya / tile mosaic) ---------- */
const mashrabiya = (v: Variant, t: number): React.ReactNode => {
  const a = opt(v, "a", 120);
  const motion = String(opt(v, "motion", "sweep"));
  const filled = opt(v, "fill", 0) === 1;
  const [c0, c1, c2, c3, c4] = v.c;
  const s = a * (1 + Math.SQRT2);
  const Ro = a / (2 * Math.sin(Math.PI / 8));
  const oct = ptsToStr(regPoly(8, Ro, Math.PI / 8));
  const sq = ptsToStr(regPoly(4, a / Math.SQRT2, 0));
  const cols = Math.ceil(W / s) + 3;
  const rows = Math.ceil(H / s) + 3;
  const ox = W / 2 - Math.floor(cols / 2) * s;
  const oy = H / 2 - Math.floor(rows / 2) * s;
  const nodes: React.ReactNode[] = [];
  for (let j = -1; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      const x = ox + i * s;
      const y = oy + j * s;
      const sweep = wave01(t, 1, -(x + y) / (W + H) * 1.7);
      const dir = mod(i + j, 2) === 0 ? 1 : -1;
      const neon = motion === "pulse";
      const octFill = neon ? shade(c3, 0.07) : filled
        ? cyc([c0, c1, c4], (i * 0.13 + j * 0.09) + (motion === "cycle" ? t : 0))
        : motion === "sweep"
          ? shade(c1, 0.0 + 0.16 * sweep)
          : c1;
      const sqFill = filled ? c3 : motion === "sweep" ? shade(c3, 0.05 + 0.1 * sweep) : c3;
      const pulse = motion === "pulse" ? 0.78 + 0.22 * wave01(t, 1, -(x + y) / (W + H)) : 1;
      const rotIn = motion === "spin" ? dir * 45 * t * DEG : 0;
      nodes.push(
        <g key={i + "_" + j}>
          <g transform={"translate(" + f2(x) + " " + f2(y) + ")"}>
            <polygon points={oct} fill={octFill} stroke={neon ? c1 : filled ? c3 : c0} strokeWidth={filled ? 6 : 5} strokeLinejoin="round" />
            <polygon points={ptsToStr(spikeStar(8, Ro * 0.74 * pulse, Ro * 0.42 * pulse, rotIn))} fill={neon ? shade(c0, -0.35) : filled ? c2 : c3} stroke={neon ? c1 : filled ? c3 : c2} strokeWidth={3} strokeOpacity={motion === "sweep" ? 0.4 + 0.6 * sweep : 1} />
            <circle r={Ro * 0.12} fill={filled ? c3 : c0} />
          </g>
          <g transform={"translate(" + f2(x + s / 2) + " " + f2(y + s / 2) + ")"}>
            <polygon points={sq} fill={sqFill} stroke={neon ? c0 : filled ? c3 : c0} strokeWidth={filled ? 5 : 4.5} strokeLinejoin="round" />
            <polygon points={ptsToStr(spikeStar(4, (a / Math.SQRT2) * 0.62 * pulse, (a / Math.SQRT2) * 0.24 * pulse, -rotIn * 2))} fill={filled ? c4 : c0} fillOpacity={motion === "sweep" ? 0.4 + 0.6 * sweep : 0.9} />
          </g>
        </g>,
      );
    }
  }
  return <>{nodes}</>;
};

export const islamicMoroccanEngine = (v: Variant, t: number): React.ReactNode => {
  switch (v.mode) {
    case "circle-lattice":
      return circleLattice(v, t);
    case "khatam":
      return khatam(v, t);
    case "ogee":
      return ogee(v, t);
    case "hexagram":
      return hexagram(v, t);
    case "rosette":
      return rosette(v, t);
    default:
      return mashrabiya(v, t);
  }
};
