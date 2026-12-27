import React from "react";
import {flick, halo, lantern} from "../engines/ramadanLanterns";
import type {LanternOpts} from "../engines/ramadanLanterns";
import {f2, mod, mulberry32, shade, wave, wave01} from "../lib/core";
import {ptsToStr, spikeStar} from "../lib/geom";
import type {GlowAsset} from "./glowData";

/* =====================================================================================
 * Opportunity pack OPP-01 scenes. Every scene is a pure function of (asset, t) drawn on the asset's
 * own logical canvas (a.w x a.h), so one set of scenes serves 16:9, 9:16, 4:5 and 1:1 layouts.
 * Videos loop with whole-number cycles; stills use t = 0; vectors are static and transparent.
 * ===================================================================================== */

const num = (a: GlowAsset, k: string, d: number): number => (typeof a.o[k] === "number" ? (a.o[k] as number) : d);
const hashId = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const unit = (a: GlowAsset): number => Math.min(a.w, a.h) / 1080;

const L = (a: GlowAsset, key: string, h: number, light: number, extra: Partial<LanternOpts> = {}): React.ReactNode =>
  lantern({key, w: h * 0.55, h, frame: a.c[0], glow: a.c[1], glass: a.c[2], light, cap: a.o.cap === "dome" ? "dome" : "cone", arch: a.o.arch === "round" ? "round" : "pointed", panels: 3, ...extra});

const bgLayer = (a: GlowAsset): React.ReactNode => (
  <>
    <defs>
      <linearGradient id="gbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={a.c[3]} />
        <stop offset="100%" stopColor={a.bg} />
      </linearGradient>
      <radialGradient id="gvig" cx="50%" cy="50%" r="75%">
        <stop offset="55%" stopColor="#000000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000000" stopOpacity={0.55} />
      </radialGradient>
    </defs>
    <rect width={a.w} height={a.h} fill="url(#gbg)" />
  </>
);
const vig = (a: GlowAsset): React.ReactNode => <rect width={a.w} height={a.h} fill="url(#gvig)" />;

const starsOf = (a: GlowAsset, t: number, n: number, maxY = 0.7): React.ReactNode => {
  const r = mulberry32(hashId(a.id) + 11);
  const u = unit(a);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = r() * a.w;
    const y = r() * a.h * maxY;
    const s = (1.2 + r() * 2.8) * u;
    const k = 1 + Math.floor(r() * 3);
    const ph = r();
    out.push(<circle key={i} cx={f2(x)} cy={f2(y)} r={f2(s)} fill={a.c[4]} fillOpacity={0.2 + 0.8 * wave01(t, k, ph)} />);
  }
  return <>{out}</>;
};

const bokehOf = (a: GlowAsset, t: number, n: number): React.ReactNode => {
  const r = mulberry32(hashId(a.id) + 29);
  const u = unit(a);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = r() * a.w;
    const y0 = r() * a.h;
    const rad = (16 + r() * 56) * u;
    const ph = r();
    const y = mod(y0 - a.h * t, a.h);
    for (const oy of [0, a.h]) {
      const Y = y - oy;
      if (Y < -rad || Y > a.h + rad) continue;
      out.push(
        <circle key={i + "_" + oy} cx={f2(x + 14 * u * wave(t, 1, ph))} cy={f2(Y)} r={f2(rad * (1 + 0.08 * wave(t, 2, ph)))} fill={shade(a.c[1], 0.35)} fillOpacity={0.06 + 0.12 * wave01(t, 1, ph)} stroke={shade(a.c[1], 0.5)} strokeOpacity={0.12 + 0.18 * wave01(t, 1, ph)} strokeWidth={2 * u} />,
      );
    }
  }
  return <>{out}</>;
};

const sparksOf = (a: GlowAsset, t: number, n: number): React.ReactNode => {
  const sp = mulberry32(hashId(a.id) + 41);
  const u = unit(a);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = sp() * a.w;
    const y0 = sp() * a.h;
    out.push(<circle key={i} cx={f2(x + 10 * u * wave(t, 1, sp()))} cy={f2(mod(y0 - a.h * t, a.h))} r={f2((2 + sp() * 3) * u)} fill={a.c[4]} fillOpacity={0.15 + 0.4 * sp()} />);
  }
  return <>{out}</>;
};

/** Crescent as a single path (no masks), opening to the right. Returns the path and the upper tip position. */
const crescent = (cx: number, cy: number, R: number): {d: string; tipX: number; tipY: number} => {
  const dd = 0.34 * R;
  const rr = 0.88 * R;
  const xs = (dd * dd + R * R - rr * rr) / (2 * dd);
  const ys = Math.sqrt(R * R - xs * xs);
  const d = "M" + f2(cx + xs) + " " + f2(cy - ys) + "A" + f2(R) + " " + f2(R) + " 0 1 0 " + f2(cx + xs) + " " + f2(cy + ys) + "A" + f2(rr) + " " + f2(rr) + " 0 1 1 " + f2(cx + xs) + " " + f2(cy - ys) + "Z";
  return {d, tipX: cx + xs, tipY: cy - ys};
};

export type Scene = (a: GlowAsset, t: number) => React.ReactNode;

/* ------------------------------------ scenes ------------------------------------ */

const hero: Scene = (a, t) => {
  const x = a.w * num(a, "x", 0.5);
  const lh = a.h * num(a, "lh", 0.64);
  const chain = a.h * num(a, "chain", 0.12);
  const light = flick(t, 0.1);
  return (
    <>
      {bgLayer(a)}
      {starsOf(a, t, 70)}
      {bokehOf(a, t, 26)}
      {halo("h", x, chain + lh * 0.52, lh * 1.25, a.c[1], 0.32 + 0.25 * light)}
      <g transform={"translate(" + f2(x) + " 0) rotate(" + f2(2.4 * wave(t, 1, 0)) + ")"}>
        <line x1={0} y1={0} x2={0} y2={f2(chain)} stroke={a.c[0]} strokeWidth={4 * unit(a)} />
        <g transform={"translate(0 " + f2(chain) + ")"}>{L(a, "h", lh, light)}</g>
      </g>
      {vig(a)}
    </>
  );
};

const standing: Scene = (a, t) => {
  const x = a.w * num(a, "x", 0.5);
  const lh = a.h * num(a, "lh", 0.34);
  const base = a.h * num(a, "base", 0.86);
  const light = flick(t, 0.15);
  return (
    <>
      {bgLayer(a)}
      {starsOf(a, t, 60, 0.55)}
      {bokehOf(a, t, 22)}
      <rect x={0} y={f2(base)} width={a.w} height={f2(a.h - base)} fill={shade(a.bg, -0.45)} />
      {halo("s", x, base - lh * 0.5, lh * 1.1, a.c[1], 0.3 + 0.25 * light)}
      <ellipse cx={f2(x)} cy={f2(base + 12 * unit(a))} rx={f2(lh * 0.34)} ry={f2(lh * 0.035)} fill={a.c[1]} fillOpacity={0.1 + 0.12 * light} />
      <g transform={"translate(" + f2(x) + " " + f2(base - lh) + ")"}>{L(a, "s", lh, light, {standing: true})}</g>
      {sparksOf(a, t, 36)}
      {vig(a)}
    </>
  );
};

const pair: Scene = (a, t) => {
  const x1 = a.w * num(a, "x", 0.74);
  const lh = a.h * num(a, "lh", 0.6);
  const ch = a.h * num(a, "chain", 0.1);
  const x2 = x1 - a.w * 0.15;
  const lh2 = lh * 0.64;
  const ch2 = ch + lh * 0.3;
  const l1 = flick(t, 0.1);
  const l2 = flick(t, 0.55);
  return (
    <>
      {bgLayer(a)}
      {starsOf(a, t, 70)}
      {bokehOf(a, t, 26)}
      {halo("p1", x1, ch + lh * 0.52, lh * 1.2, a.c[1], 0.3 + 0.25 * l1)}
      {halo("p2", x2, ch2 + lh2 * 0.52, lh2 * 1.2, a.c[1], 0.3 + 0.25 * l2)}
      <g transform={"translate(" + f2(x1) + " 0) rotate(" + f2(2.4 * wave(t, 1, 0)) + ")"}>
        <line x1={0} y1={0} x2={0} y2={f2(ch)} stroke={a.c[0]} strokeWidth={4 * unit(a)} />
        <g transform={"translate(0 " + f2(ch) + ")"}>{L(a, "p1", lh, l1)}</g>
      </g>
      <g transform={"translate(" + f2(x2) + " 0) rotate(" + f2(3 * wave(t, 1, 0.4)) + ")"}>
        <line x1={0} y1={0} x2={0} y2={f2(ch2)} stroke={a.c[0]} strokeWidth={3 * unit(a)} />
        <g transform={"translate(0 " + f2(ch2) + ")"}>{L(a, "p2", lh2, l2)}</g>
      </g>
      {vig(a)}
    </>
  );
};

const projection: Scene = (a, t) => {
  const cx = a.w * num(a, "x", 0.27);
  const cy = a.h * num(a, "cy", 0.5);
  const shapes = String(a.o.shapes ?? "arch,dia,dot").split(",");
  const els: React.ReactNode[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = a.h * (0.3 + i * 0.1);
    const n = 9 + i * 2;
    const dirn = i % 2 === 0 ? 1 : -1;
    const kind = shapes[i % shapes.length];
    const size = a.h * (0.032 + i * 0.0045);
    const base = Math.max(0.1, 1 - i * 0.085) * (0.78 + 0.22 * flick(t, i * 0.13));
    for (let j = 0; j < n; j++) {
      const ang = (j * 360) / n + dirn * (360 / n) * t + i * 7;
      const rr = (ang * Math.PI) / 180;
      const px = cx + rad * Math.cos(rr);
      const py = cy + rad * Math.sin(rr);
      if (px < -60 || px > a.w + 60 || py < -60 || py > a.h + 60) continue;
      const fade = px > cx ? Math.max(0, 1 - (px - cx) / (a.w * 0.6)) : 1;
      const al = base * fade;
      if (al < 0.04) continue;
      let shape: React.ReactNode;
      if (kind === "dot") shape = <circle r={size * 0.5} fill={a.c[1]} />;
      else if (kind === "dia") shape = <rect x={-size * 0.5} y={-size * 0.5} width={size} height={size} transform="rotate(45)" fill={a.c[1]} />;
      else if (kind === "arch")
        shape = <path d={"M" + f2(-size * 0.45) + " " + f2(size * 0.6) + "V" + f2(-size * 0.1) + "Q" + f2(-size * 0.45) + " " + f2(-size * 0.6) + " 0 " + f2(-size * 0.85) + "Q" + f2(size * 0.45) + " " + f2(-size * 0.6) + " " + f2(size * 0.45) + " " + f2(-size * 0.1) + "V" + f2(size * 0.6) + "Z"} fill={a.c[1]} />;
      else shape = <polygon points={ptsToStr(spikeStar(8, size * 0.85, size * 0.4))} fill={a.c[1]} />;
      els.push(
        <g key={i + "_" + j} transform={"translate(" + f2(px) + " " + f2(py) + ") rotate(" + f2(ang) + ")"} opacity={f2(al)}>
          {shape}
        </g>,
      );
    }
  }
  const light = flick(t, 0.2);
  const lh = a.h * 0.5;
  const chain = cy - lh * 0.5;
  return (
    <>
      {bgLayer(a)}
      {halo("pj", cx, cy, a.h * 1.0, a.c[1], 0.4 + 0.14 * light)}
      {els}
      {halo("pj2", cx, cy, lh * 0.8, a.c[1], 0.55 + 0.25 * light)}
      <g transform={"translate(" + f2(cx) + " 0)"}>
        <line x1={0} y1={0} x2={0} y2={f2(chain)} stroke={a.c[0]} strokeWidth={4 * unit(a)} />
        <g transform={"translate(0 " + f2(chain) + ")"}>{L(a, "pj", lh, light)}</g>
      </g>
      {vig(a)}
    </>
  );
};

const crescentScene: Scene = (a, t) => {
  const R = a.h * num(a, "R", 0.2);
  const cx0 = a.w * num(a, "x", 0.7);
  const cy0 = a.h * 0.3;
  const cr = crescent(cx0, cy0, R);
  const lh = a.h * 0.36;
  const chain = a.h * 0.12;
  const light = flick(t, 0.3);
  return (
    <>
      {bgLayer(a)}
      {starsOf(a, t, 90, 0.8)}
      {halo("c", cx0, cy0, R * 2.2, a.c[1], 0.22 + 0.16 * (0.5 + 0.5 * wave(t, 1, 0)))}
      <path d={cr.d} fill={a.c[2]} />
      {halo("lc", cr.tipX, cr.tipY + chain + lh * 0.5, lh * 0.9, a.c[1], 0.3 + 0.25 * light)}
      <g transform={"translate(" + f2(cr.tipX) + " " + f2(cr.tipY) + ") rotate(" + f2(3 * wave(t, 1, 0.1)) + ")"}>
        <line x1={0} y1={0} x2={0} y2={f2(chain)} stroke={a.c[0]} strokeWidth={4 * unit(a)} />
        <g transform={"translate(0 " + f2(chain) + ")"}>{L(a, "c", lh, light)}</g>
      </g>
      {bokehOf(a, t, 14)}
      {vig(a)}
    </>
  );
};

const trio: Scene = (a, t) => {
  const x = a.w * num(a, "x", 0.3);
  const lh = a.h * num(a, "lh", 0.5);
  const base = a.h * num(a, "base", 0.84);
  const spec: [number, number][] = [[-0.17, 0.82], [0, 1], [0.15, 0.64]];
  const items: React.ReactNode[] = [];
  spec.forEach(([dx, k], i) => {
    const h = lh * k;
    const px = x + a.w * dx;
    const light = flick(t, i * 0.21);
    items.push(
      <g key={i}>
        {halo("t" + i, px, base - h * 0.5, h * 0.95, a.c[1], 0.3 + 0.25 * light)}
        <ellipse cx={f2(px)} cy={f2(base + 16 * unit(a))} rx={f2(h * 0.32)} ry={f2(h * 0.035)} fill={a.c[1]} fillOpacity={0.1 + 0.12 * light} />
        <g transform={"translate(" + f2(px) + " " + f2(base - h) + ")"}>{L(a, "t" + i, h, light, {standing: true, cap: i % 2 === 0 ? "cone" : "dome"})}</g>
      </g>,
    );
  });
  return (
    <>
      {bgLayer(a)}
      {starsOf(a, t, 50, 0.55)}
      {bokehOf(a, t, 20)}
      <rect x={0} y={f2(base)} width={a.w} height={f2(a.h - base)} fill={shade(a.bg, -0.45)} />
      {items}
      {sparksOf(a, t, 36)}
      {vig(a)}
    </>
  );
};

const swag = (a: GlowAsset, x0: number, x1: number, y: number, sag: number): {P: (u: number) => [number, number]; d: string} => {
  const P0: [number, number] = [x0, y];
  const P1: [number, number] = [(x0 + x1) / 2, y + sag * 2];
  const P2: [number, number] = [x1, y];
  return {
    P: (u) => [(1 - u) * (1 - u) * P0[0] + 2 * u * (1 - u) * P1[0] + u * u * P2[0], (1 - u) * (1 - u) * P0[1] + 2 * u * (1 - u) * P1[1] + u * u * P2[1]],
    d: "M" + f2(P0[0]) + " " + f2(P0[1]) + "Q" + f2(P1[0]) + " " + f2(P1[1]) + " " + f2(P2[0]) + " " + f2(P2[1]),
  };
};

const garlandScene = (a: GlowAsset, t: number, x0: number, x1: number, sizes: number[], chains: number[], sag: number): React.ReactNode => {
  const S = swag(a, x0, x1, a.h * 0.03, sag);
  const n = sizes.length;
  const items: React.ReactNode[] = [];
  const halos: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const [ax, ay] = S.P((i + 0.5) / n);
    const ph = (i * 0.37) % 1;
    const light = flick(t, ph);
    const lh = a.h * sizes[i];
    const ch = a.h * chains[i];
    halos.push(<g key={"h" + i}>{halo("g" + i, ax, ay + ch + lh * 0.5, lh * 0.95, a.c[1], 0.3 + 0.25 * light)}</g>);
    items.push(
      <g key={i} transform={"translate(" + f2(ax) + " " + f2(ay) + ") rotate(" + f2(3 * wave(t, 1, ph)) + ")"}>
        <line x1={0} y1={0} x2={0} y2={f2(ch)} stroke={a.c[0]} strokeWidth={3 * unit(a)} />
        <g transform={"translate(0 " + f2(ch) + ")"}>{L(a, "g" + i, lh, light)}</g>
      </g>,
    );
  }
  return (
    <>
      {bgLayer(a)}
      {starsOf(a, t, 45, 0.6)}
      {bokehOf(a, t, 18)}
      {halos}
      <path d={S.d} fill="none" stroke={a.c[0]} strokeWidth={5 * unit(a)} />
      {items}
      {vig(a)}
    </>
  );
};

const banner: Scene = (a, t) => garlandScene(a, t, -a.w * 0.04, a.w * 1.04, [0.3, 0.36, 0.27, 0.34, 0.29], [0.05, 0.1, 0.06, 0.09, 0.07], a.h * 0.1);
const corner: Scene = (a, t) => garlandScene(a, t, -a.w * 0.05, a.w * 0.8, [0.19, 0.15, 0.11], [0.04, 0.085, 0.05], a.h * 0.06);

const arch: Scene = (a, t) => {
  const x0 = a.w * 0.1;
  const x1 = a.w * 0.9;
  const xm = a.w / 2;
  const yb = a.h * 0.94;
  const yt = a.h * 0.06;
  const ys = a.h * 0.34;
  const d = (ix: number, iy: number): string =>
    "M" + f2(x0 + ix) + " " + f2(yb) + "V" + f2(ys + iy) + "Q" + f2(x0 + ix) + " " + f2((ys + yt) / 2 + iy) + " " + f2(xm) + " " + f2(yt + iy) + "Q" + f2(x1 - ix) + " " + f2((ys + yt) / 2 + iy) + " " + f2(x1 - ix) + " " + f2(ys + iy) + "V" + f2(yb);
  const light = flick(t, 0.1);
  const lh = a.h * 0.27;
  const chain = a.h * 0.075;
  const c = crescent(a.w * 0.3, a.h * 0.17, a.h * 0.045);
  const diamonds: React.ReactNode[] = [];
  for (let i = 0; i < 11; i++) diamonds.push(<rect key={i} x={f2(a.w * (0.2 + i * 0.06) - 9)} y={f2(a.h * 0.895)} width={18} height={18} transform={"rotate(45 " + f2(a.w * (0.2 + i * 0.06)) + " " + f2(a.h * 0.904) + ")"} fill={a.c[0]} fillOpacity={0.9} />);
  return (
    <>
      {bgLayer(a)}
      {starsOf(a, t, 40, 0.5)}
      <path d={d(0, 0) + "Z"} fill={a.c[3]} fillOpacity={0.35} />
      <path d={d(0, 0)} fill="none" stroke={a.c[0]} strokeWidth={a.w * 0.013} strokeLinejoin="round" />
      <path d={d(a.w * 0.03, a.h * 0.03)} fill="none" stroke={shade(a.c[0], 0.35)} strokeWidth={a.w * 0.004} strokeLinejoin="round" />
      <path d={c.d} fill={a.c[2]} />
      {halo("ar", xm, yt + chain + lh * 0.5, lh * 1.0, a.c[1], 0.3 + 0.25 * light)}
      <g transform={"translate(" + f2(xm) + " " + f2(yt + a.h * 0.02) + ") rotate(" + f2(2 * wave(t, 1, 0)) + ")"}>
        <line x1={0} y1={0} x2={0} y2={f2(chain)} stroke={a.c[0]} strokeWidth={4} />
        <g transform={"translate(0 " + f2(chain) + ")"}>{L(a, "ar", lh, light)}</g>
      </g>
      {diamonds}
      {vig(a)}
    </>
  );
};

const story: Scene = (a, t) => {
  const light = flick(t, 0.1);
  const lh = a.h * 0.2;
  const chain = a.h * 0.05;
  const x = a.w * 0.36;
  const c = crescent(a.w * 0.74, a.h * 0.14, a.h * 0.05);
  const stars: React.ReactNode[] = [];
  for (let i = 0; i < 9; i++) stars.push(<polygon key={i} points={ptsToStr(spikeStar(8, 22, 10, 0, a.w * (0.1 + i * 0.1), a.h * 0.945))} fill={a.c[0]} />);
  return (
    <>
      {bgLayer(a)}
      {starsOf(a, t, 60, 0.4)}
      {halo("st", x, chain + lh * 0.5, lh * 1.1, a.c[1], 0.3 + 0.25 * light)}
      <path d={c.d} fill={a.c[2]} />
      <g transform={"translate(" + f2(x) + " 0) rotate(" + f2(2.4 * wave(t, 1, 0)) + ")"}>
        <line x1={0} y1={0} x2={0} y2={f2(chain)} stroke={a.c[0]} strokeWidth={4} />
        <g transform={"translate(0 " + f2(chain) + ")"}>{L(a, "st", lh, light)}</g>
      </g>
      <line x1={f2(a.w * 0.06)} y1={f2(a.h * 0.92)} x2={f2(a.w * 0.94)} y2={f2(a.h * 0.92)} stroke={a.c[0]} strokeWidth={3} strokeOpacity={0.7} />
      {stars}
      {vig(a)}
    </>
  );
};

/* ------------------------------------ vectors (static, transparent) ------------------------------------ */

const vecSet: Scene = (a) => {
  const sets: {c: [string, string, string]; cap: "cone" | "dome"; arch: "pointed" | "round"}[] = [
    {c: ["#C99A3B", "#FFB347", "#FFD98A"], cap: "cone", arch: "pointed"},
    {c: ["#B8683A", "#38D9C8", "#BFFCF4"], cap: "dome", arch: "round"},
    {c: ["#D8A38E", "#FF9E7A", "#FFD2B8"], cap: "cone", arch: "pointed"},
  ];
  return (
    <>
      {sets.map((s, i) => {
        const x = a.w * (0.2 + i * 0.3);
        const lh = a.h * 0.8;
        return (
          <g key={i} transform={"translate(" + f2(x) + " " + f2(a.h * 0.08) + ")"}>
            <line x1={0} y1={f2(-a.h * 0.05)} x2={0} y2={f2(a.h * 0.02)} stroke={s.c[0]} strokeWidth={5} />
            <g transform={"translate(0 " + f2(a.h * 0.02) + ")"}>{lantern({key: "v" + i, w: lh * 0.55, h: lh, frame: s.c[0], glow: s.c[1], glass: s.c[2], light: 0.85, cap: s.cap, arch: s.arch, panels: 3})}</g>
          </g>
        );
      })}
    </>
  );
};

const vecEmblem: Scene = (a) => {
  const cx = a.w / 2;
  const cy = a.h / 2;
  const cr = crescent(cx - 70, cy + 20, 240);
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < 24; i++) {
    const ang = (i * Math.PI * 2) / 24;
    dots.push(<circle key={i} cx={f2(cx + 418 * Math.cos(ang))} cy={f2(cy + 418 * Math.sin(ang))} r={i % 2 === 0 ? 7 : 4} fill={a.c[0]} />);
  }
  const stars: [number, number, number][] = [[270, 260, 20], [250, 740, 16], [690, 700, 18], [740, 340, 14], [520, 170, 16]];
  return (
    <>
      <circle cx={cx} cy={cy} r={462} fill="none" stroke={a.c[0]} strokeWidth={14} />
      <circle cx={cx} cy={cy} r={436} fill="none" stroke={shade(a.c[0], 0.3)} strokeWidth={4} />
      {dots}
      <path d={cr.d} fill={a.c[0]} />
      <g transform={"translate(" + f2(cr.tipX) + " " + f2(cr.tipY) + ")"}>
        <line x1={0} y1={0} x2={0} y2={60} stroke={a.c[0]} strokeWidth={5} />
        <g transform="translate(0 60)">{lantern({key: "e", w: 190, h: 345, frame: a.c[0], glow: a.c[1], glass: a.c[2], light: 0.85, cap: "cone", arch: "pointed", panels: 3})}</g>
      </g>
      {stars.map((s, i) => (
        <polygon key={i} points={ptsToStr(spikeStar(8, s[2], s[2] * 0.45, 0, s[0], s[1]))} fill={a.c[0]} />
      ))}
    </>
  );
};

const vecGarland: Scene = (a) => {
  const S = swag(a, 0, a.w, a.h * 0.08, a.h * 0.2);
  const pals: [string, string, string][] = [["#C99A3B", "#FFB347", "#FFD98A"], ["#B8683A", "#38D9C8", "#BFFCF4"], ["#D8A38E", "#FF9E7A", "#FFD2B8"], ["#C99A3B", "#E5384B", "#FFB3A8"]];
  const sizes = [0.3, 0.38, 0.32, 0.4, 0.31, 0.37, 0.29];
  const chains = [0.05, 0.1, 0.06, 0.12, 0.07, 0.1, 0.05];
  const out: React.ReactNode[] = [];
  for (let i = 0; i < 7; i++) {
    const [ax, ay] = S.P((i + 0.5) / 7);
    const p = pals[i % pals.length];
    const lh = a.h * sizes[i];
    const ch = a.h * chains[i];
    out.push(
      <g key={i} transform={"translate(" + f2(ax) + " " + f2(ay) + ")"}>
        <line x1={0} y1={0} x2={0} y2={f2(ch)} stroke="#C99A3B" strokeWidth={4} />
        <g transform={"translate(0 " + f2(ch) + ")"}>{lantern({key: "w" + i, w: lh * 0.55, h: lh, frame: p[0], glow: p[1], glass: p[2], light: 0.85, cap: i % 2 === 0 ? "cone" : "dome", arch: i % 3 === 1 ? "round" : "pointed", panels: 3})}</g>
      </g>,
    );
  }
  const st: React.ReactNode[] = [];
  for (let i = 0; i < 6; i++) {
    const [sx, sy] = S.P((i + 1) / 7);
    st.push(<polygon key={i} points={ptsToStr(spikeStar(8, 20, 9, 0, sx, sy + a.h * 0.02))} fill="#C99A3B" />);
  }
  return (
    <>
      <path d={S.d} fill="none" stroke="#C99A3B" strokeWidth={6} />
      {out}
      {st}
    </>
  );
};

export const GLOW_SCENES: Record<string, Scene> = {hero, standing, pair, projection, crescent: crescentScene, trio, banner, corner, arch, story, vecSet, vecEmblem, vecGarland};
