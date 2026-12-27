import React from "react";
import type {Variant} from "../catalog";
import {H, W, f2, mixHex, mod, mulberry32, opt, shade, wave, wave01} from "../lib/core";
import {ptsToStr, spikeStar} from "../lib/geom";

/* =====================================================================================
 * Ramadan lanterns (fanous). Pure geometry: no calligraphy, no text, no people.
 * palette: v.c = [frame metal, glow, accent glass, sky top, star/bokeh]
 * ===================================================================================== */

export const flick = (t: number, ph: number): number => 0.5 + 0.5 * (0.6 * wave(t, 3, ph) + 0.4 * wave(t, 5, ph * 1.7 + 0.3));

export type LanternOpts = {
  key: string;
  w: number;
  h: number;
  frame: string;
  glow: string;
  glass: string;
  light: number; // 0..1 flicker state
  cap?: "cone" | "dome";
  arch?: "pointed" | "round";
  panels?: number;
  simple?: boolean;
  standing?: boolean;
};

/** Draws a lantern with its attachment ring at the local origin (0,0); it hangs downward. */
export const lantern = (o: LanternOpts): React.ReactNode => {
  const {w, h, frame, glow, glass, key} = o;
  const panels = o.panels ?? 3;
  const cap = o.cap ?? "cone";
  const arch = o.arch ?? "pointed";
  const bw = w * 0.64;
  const cw = w * 0.9;
  const yCapTop = h * 0.1;
  const yCapBot = h * 0.27;
  const yTop = h * 0.27;
  const yBot = h * 0.78;
  const yBaseBot = h * 0.93;
  const mid = (yTop + yBot) / 2;
  const dark = shade(frame, -0.5);
  const hi = shade(frame, 0.4);
  const lit = mixHex(glow, "#ffffff", 0.6);
  const mf = "url(#mf" + key + ")";
  const capPath =
    cap === "cone"
      ? "M" + f2(-cw / 2) + " " + f2(yCapBot) + "Q" + f2(-cw * 0.16) + " " + f2((yCapTop + yCapBot) / 2) + " 0 " + f2(yCapTop) + "Q" + f2(cw * 0.16) + " " + f2((yCapTop + yCapBot) / 2) + " " + f2(cw / 2) + " " + f2(yCapBot) + "Z"
      : "M" + f2(-cw / 2) + " " + f2(yCapBot) + "C" + f2(-cw * 0.62) + " " + f2(yCapBot - (yCapBot - yCapTop) * 0.7) + " " + f2(-cw * 0.12) + " " + f2(yCapTop + (yCapBot - yCapTop) * 0.3) + " 0 " + f2(yCapTop) +
        "C" + f2(cw * 0.12) + " " + f2(yCapTop + (yCapBot - yCapTop) * 0.3) + " " + f2(cw * 0.62) + " " + f2(yCapBot - (yCapBot - yCapTop) * 0.7) + " " + f2(cw / 2) + " " + f2(yCapBot) + "Z";
  const gap = bw * 0.045;
  const span = bw * 0.88;
  const ww = span / panels - gap;
  const wins: React.ReactNode[] = [];
  for (let i = 0; i < panels; i++) {
    const x0 = -span / 2 + i * (span / panels) + gap / 2;
    const x1 = x0 + ww;
    const xm = (x0 + x1) / 2;
    const yb = yBot - h * 0.035;
    const yt = yTop + h * 0.04;
    const ys = arch === "round" ? yt + ww / 2 : yt + ww * 0.95;
    const d =
      arch === "round"
        ? "M" + f2(x0) + " " + f2(yb) + "V" + f2(ys) + "A" + f2(ww / 2) + " " + f2(ww / 2) + " 0 0 1 " + f2(x1) + " " + f2(ys) + "V" + f2(yb) + "Z"
        : "M" + f2(x0) + " " + f2(yb) + "V" + f2(ys) + "Q" + f2(x0) + " " + f2((ys + yt) / 2) + " " + f2(xm) + " " + f2(yt) + "Q" + f2(x1) + " " + f2((ys + yt) / 2) + " " + f2(x1) + " " + f2(ys) + "V" + f2(yb) + "Z";
    const cy2 = (ys + yb) / 2;
    wins.push(
      <g key={i}>
        <path d={d} fill={"url(#lg" + key + ")"} stroke={hi} strokeWidth={h * 0.007} strokeLinejoin="round" />
        {o.simple ? null : (
          <>
            <polygon points={ptsToStr(spikeStar(8, ww * 0.34, ww * 0.15, 0, xm, cy2))} fill={dark} fillOpacity={0.78} />
            <circle cx={xm} cy={f2(ys - ww * 0.18)} r={ww * 0.05} fill={dark} fillOpacity={0.7} />
            <circle cx={xm} cy={f2(yb - ww * 0.14)} r={ww * 0.05} fill={dark} fillOpacity={0.7} />
            <line x1={x0} y1={f2(cy2 - ww * 0.55)} x2={x1} y2={f2(cy2 - ww * 0.55)} stroke={dark} strokeOpacity={0.3} strokeWidth={h * 0.004} />
            <line x1={x0} y1={f2(cy2 + ww * 0.55)} x2={x1} y2={f2(cy2 + ww * 0.55)} stroke={dark} strokeOpacity={0.3} strokeWidth={h * 0.004} />
          </>
        )}
      </g>,
    );
  }
  const scallops: React.ReactNode[] = [];
  const sc = 9;
  if (!o.simple) {
    for (let i = 0; i < sc; i++) {
      const x0 = -cw / 2 + (i * cw) / sc;
      const x1 = x0 + cw / sc;
      scallops.push(<path key={"s" + i} d={"M" + f2(x0) + " " + f2(yCapBot + h * 0.012) + "A" + f2(cw / sc / 2) + " " + f2(cw / sc / 2) + " 0 0 0 " + f2(x1) + " " + f2(yCapBot + h * 0.012) + "Z"} fill={dark} />);
    }
  }
  const dots: React.ReactNode[] = [];
  if (!o.simple) {
    for (let i = 0; i < 7; i++) dots.push(<circle key={"d" + i} cx={f2(-bw * 0.42 + (i * bw * 0.84) / 6)} cy={f2(yBot + h * 0.001)} r={h * 0.007} fill={hi} />);
  }
  return (
    <g>
      <defs>
        <radialGradient id={"lg" + key} gradientUnits="userSpaceOnUse" cx={0} cy={f2(mid)} r={f2(bw * 0.8)}>
          <stop offset="0%" stopColor={lit} stopOpacity={1} />
          <stop offset="40%" stopColor={glow} stopOpacity={0.6 + 0.4 * o.light} />
          <stop offset="100%" stopColor={glass} stopOpacity={0.6 + 0.35 * o.light} />
        </radialGradient>
        <linearGradient id={"mf" + key} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shade(frame, -0.3)} />
          <stop offset="35%" stopColor={shade(frame, 0.3)} />
          <stop offset="65%" stopColor={frame} />
          <stop offset="100%" stopColor={shade(frame, -0.45)} />
        </linearGradient>
      </defs>
      {o.standing ? null : <circle cy={h * 0.03} r={h * 0.024} fill="none" stroke={hi} strokeWidth={h * 0.009} />}
      <rect x={-h * 0.009} y={h * 0.05} width={h * 0.018} height={h * 0.06} fill={mf} />
      <circle cy={h * 0.075} r={h * 0.019} fill={hi} />
      <path d={capPath} fill={mf} stroke={dark} strokeWidth={h * 0.004} strokeLinejoin="round" />
      {scallops}
      <rect x={-cw / 2} y={yCapBot - h * 0.014} width={cw} height={h * 0.028} rx={h * 0.006} fill={dark} />
      <path d={"M" + f2(-bw / 2) + " " + f2(yTop) + "L" + f2(bw / 2) + " " + f2(yTop) + "L" + f2(bw * 0.44) + " " + f2(yBot) + "L" + f2(-bw * 0.44) + " " + f2(yBot) + "Z"} fill={mf} stroke={dark} strokeWidth={h * 0.004} />
      {wins}
      <path d={"M" + f2(-bw * 0.52) + " " + f2(yBot) + "L" + f2(bw * 0.52) + " " + f2(yBot) + "L" + f2(bw * 0.3) + " " + f2(yBaseBot) + "L" + f2(-bw * 0.3) + " " + f2(yBaseBot) + "Z"} fill={mf} stroke={dark} strokeWidth={h * 0.004} />
      <rect x={-bw * 0.54} y={yBot - h * 0.012} width={bw * 1.08} height={h * 0.026} rx={h * 0.006} fill={dark} />
      {dots}
      {o.standing ? (
        <rect x={-bw * 0.36} y={yBaseBot} width={bw * 0.72} height={h * 0.032} rx={h * 0.008} fill={dark} />
      ) : (
        <>
          <path d={"M" + f2(-bw * 0.12) + " " + f2(yBaseBot) + "L" + f2(bw * 0.12) + " " + f2(yBaseBot) + "L0 " + f2(yBaseBot + h * 0.045) + "Z"} fill={mf} />
          <circle cy={yBaseBot + h * 0.055} r={h * 0.016} fill={hi} />
        </>
      )}
    </g>
  );
};

export const halo = (key: string, cx: number, cy: number, r: number, glow: string, a: number): React.ReactNode => (
  <>
    <defs>
      <radialGradient id={"hl" + key}>
        <stop offset="0%" stopColor={glow} stopOpacity={a} />
        <stop offset="45%" stopColor={glow} stopOpacity={a * 0.35} />
        <stop offset="100%" stopColor={glow} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={f2(cx)} cy={f2(cy)} r={f2(r)} fill={"url(#hl" + key + ")"} />
  </>
);

const nightBg = (v: Variant): React.ReactNode => (
  <>
    <defs>
      <linearGradient id="nbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={v.c[3]} />
        <stop offset="100%" stopColor={v.bg} />
      </linearGradient>
      <radialGradient id="vig" cx="50%" cy="50%" r="75%">
        <stop offset="55%" stopColor="#000000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000000" stopOpacity={0.55} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#nbg)" />
  </>
);
const vignette = (): React.ReactNode => <rect width={W} height={H} fill="url(#vig)" />;

const stars = (v: Variant, t: number, n: number, maxY = 0.72): React.ReactNode => {
  const r = mulberry32(v.seed + 11);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = r() * W;
    const y = r() * H * maxY;
    const s = 1.2 + r() * 2.8;
    const k = 1 + Math.floor(r() * 3);
    const ph = r();
    out.push(<circle key={i} cx={f2(x)} cy={f2(y)} r={f2(s)} fill={v.c[4]} fillOpacity={0.2 + 0.8 * wave01(t, k, ph)} />);
  }
  return <>{out}</>;
};

const bokeh = (v: Variant, t: number, n: number, col?: string): React.ReactNode => {
  const r = mulberry32(v.seed + 29);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = r() * W;
    const y0 = r() * H;
    const rad = 16 + r() * 56;
    const ph = r();
    const y = mod(y0 - H * t, H);
    for (const oy of [0, H]) {
      const Y = y - oy;
      if (Y < -rad || Y > H + rad) continue;
      out.push(<circle key={i + "_" + oy} cx={f2(x + 14 * wave(t, 1, ph))} cy={f2(Y)} r={f2(rad * (1 + 0.08 * wave(t, 2, ph)))} fill={mixHex(col ?? v.c[1], "#ffffff", 0.35)} fillOpacity={0.06 + 0.12 * wave01(t, 1, ph)} stroke={mixHex(col ?? v.c[1], "#ffffff", 0.5)} strokeOpacity={0.12 + 0.18 * wave01(t, 1, ph)} strokeWidth={2} />);
    }
  }
  return <>{out}</>;
};

const lanternOf = (v: Variant, key: string, w: number, h: number, light: number, extra: Partial<LanternOpts> = {}): React.ReactNode =>
  lantern({key, w, h, frame: v.c[0], glow: v.c[1], glass: v.c[2], light, cap: String(opt(v, "cap", "cone")) as "cone" | "dome", arch: String(opt(v, "arch", "pointed")) as "pointed" | "round", panels: opt(v, "panels", 3), ...extra});

/* ---------------------------------- scenes ---------------------------------- */

const hero = (v: Variant, t: number): React.ReactNode => {
  const x = W * opt(v, "x", 0.5);
  const lh = opt(v, "lh", 640) * 1.12;
  const chain = opt(v, "chain", 160);
  const lw = lh * 0.55;
  const ang = 2.4 * wave(t, 1, 0);
  const light = flick(t, 0.1);
  const midY = chain + lh * 0.52;
  return (
    <>
      {nightBg(v)}
      {stars(v, t, 70)}
      {bokeh(v, t, 26)}
      {halo("h", x, midY, lh * 1.25, v.c[1], 0.32 + 0.25 * light)}
      <g transform={"translate(" + f2(x) + " 0) rotate(" + f2(ang) + ")"}>
        <line x1={0} y1={0} x2={0} y2={chain} stroke={v.c[0]} strokeWidth={4} />
        <g transform={"translate(0 " + chain + ")"}>{lanternOf(v, "h", lw, lh, light)}</g>
      </g>
      {vignette()}
    </>
  );
};

const garland = (v: Variant, t: number): React.ReactNode => {
  const n = opt(v, "count", 5);
  const sag = opt(v, "sag", 130);
  const glasses = String(opt(v, "glasses", "")).split(",").filter(Boolean);
  const r = mulberry32(v.seed + 5);
  const P0: [number, number] = [-80, 30];
  const P1: [number, number] = [W / 2, 30 + sag * 2];
  const P2: [number, number] = [W + 80, 30];
  const B = (u: number): [number, number] => [
    (1 - u) * (1 - u) * P0[0] + 2 * u * (1 - u) * P1[0] + u * u * P2[0],
    (1 - u) * (1 - u) * P0[1] + 2 * u * (1 - u) * P1[1] + u * u * P2[1],
  ];
  const items: React.ReactNode[] = [];
  const halos: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const [ax, ay] = B(u);
    const chain = 40 + r() * 110;
    const lh = 320 + r() * 120;
    const ph = r();
    const light = flick(t, ph);
    const ang = 3.2 * wave(t, 1, ph);
    const glass = glasses.length ? glasses[i % glasses.length] : v.c[2];
    halos.push(<g key={"hl" + i}>{halo("g" + i, ax, ay + chain + lh * 0.5, lh * 0.95, glasses.length ? glass : v.c[1], 0.3 + 0.25 * light)}</g>);
    items.push(
      <g key={i} transform={"translate(" + f2(ax) + " " + f2(ay) + ") rotate(" + f2(ang) + ")"}>
        <line x1={0} y1={0} x2={0} y2={chain} stroke={v.c[0]} strokeWidth={3} />
        <g transform={"translate(0 " + f2(chain) + ")"}>{lanternOf(v, "g" + i, lh * 0.55, lh, light, {glass: glasses.length ? glass : v.c[2], glow: glasses.length ? mixHex(glass, "#ffffff", 0.25) : v.c[1]})}</g>
      </g>,
    );
  }
  return (
    <>
      {nightBg(v)}
      {stars(v, t, 55, 0.6)}
      {bokeh(v, t, 24)}
      {halos}
      <path d={"M" + P0[0] + " " + P0[1] + "Q" + P1[0] + " " + P1[1] + " " + P2[0] + " " + P2[1]} fill="none" stroke={v.c[0]} strokeWidth={5} />
      {items}
      {vignette()}
    </>
  );
};

const projection = (v: Variant, t: number): React.ReactNode => {
  const shapes = String(opt(v, "shapes", "star8,dot,dia")).split(",");
  const cx = W / 2;
  const cy = H / 2;
  const rings = 10;
  const els: React.ReactNode[] = [];
  for (let i = 0; i < rings; i++) {
    const rad = 270 + i * 100;
    const n = 10 + i * 2;
    const dirn = i % 2 === 0 ? 1 : -1;
    const kind = shapes[i % shapes.length];
    const size = 20 + i * 3.4;
    const a = Math.max(0.1, 1 - i * 0.085) * (0.78 + 0.22 * flick(t, i * 0.13));
    for (let j = 0; j < n; j++) {
      const ang = (j * 360) / n + dirn * (360 / n) * t + i * 7;
      const rr = (ang * Math.PI) / 180;
      const px = cx + rad * Math.cos(rr);
      const py = cy + rad * Math.sin(rr);
      if (px < -60 || px > W + 60 || py < -60 || py > H + 60) continue;
      let shape: React.ReactNode;
      if (kind === "dot") shape = <circle r={size * 0.5} fill={v.c[1]} />;
      else if (kind === "dia") shape = <rect x={-size * 0.5} y={-size * 0.5} width={size} height={size} transform="rotate(45)" fill={v.c[1]} />;
      else if (kind === "arch") shape = <path d={"M" + f2(-size * 0.45) + " " + f2(size * 0.6) + "V" + f2(-size * 0.1) + "Q" + f2(-size * 0.45) + " " + f2(-size * 0.6) + " 0 " + f2(-size * 0.85) + "Q" + f2(size * 0.45) + " " + f2(-size * 0.6) + " " + f2(size * 0.45) + " " + f2(-size * 0.1) + "V" + f2(size * 0.6) + "Z"} fill={v.c[1]} />;
      else if (kind === "star6") shape = <polygon points={ptsToStr(spikeStar(6, size * 0.8, size * 0.4))} fill={v.c[1]} />;
      else shape = <polygon points={ptsToStr(spikeStar(8, size * 0.85, size * 0.4))} fill={v.c[1]} />;
      els.push(
        <g key={i + "_" + j} transform={"translate(" + f2(px) + " " + f2(py) + ") rotate(" + f2(ang) + ")"} opacity={f2(a)}>
          {shape}
        </g>,
      );
    }
  }
  const light = flick(t, 0.2);
  return (
    <>
      {nightBg(v)}
      {halo("p", cx, cy, 980, v.c[1], 0.42 + 0.14 * light)}
      {els}
      {halo("p2", cx, cy + 40, 330, v.c[1], 0.55 + 0.25 * light)}
      <g transform={"translate(" + cx + " 0)"}>
        <line x1={0} y1={0} x2={0} y2={260} stroke={v.c[0]} strokeWidth={4} />
        <g transform="translate(0 260)">{lanternOf(v, "p", 290, 520, light)}</g>
      </g>
      {vignette()}
    </>
  );
};

const crescentScene = (v: Variant, t: number): React.ReactNode => {
  const flip = opt(v, "flip", 0) === 1;
  const R = opt(v, "R", 250);
  const cx0 = W * (flip ? 0.27 : 0.73);
  const cy0 = H * 0.36;
  const sgn = flip ? -1 : 1;
  const d = 0.34 * R;
  const rr = 0.88 * R;
  const tipX = cx0 + sgn * 0.5018 * R; // upper tip of the crescent (open side)
  const tipY = cy0 - 0.865 * R;
  const glowK = 0.5 + 0.5 * wave(t, 1, 0);
  const light = flick(t, 0.3);
  const ang = 3 * wave(t, 1, 0.1);
  const chain = 150;
  const lh = 400;
  const skyline = opt(v, "skyline", 1) === 1;
  const sky: React.ReactNode[] = [];
  if (skyline) {
    const col = shade(v.bg, -0.6);
    const base = H;
    const dome = (x: number, bwid: number, bh: number, key: string): void => {
      sky.push(
        <g key={key} fill={col}>
          <rect x={x - bwid / 2} y={base - bh} width={bwid} height={bh} />
          <path d={"M" + f2(x - bwid * 0.42) + " " + f2(base - bh) + "A" + f2(bwid * 0.42) + " " + f2(bwid * 0.42) + " 0 0 1 " + f2(x + bwid * 0.42) + " " + f2(base - bh) + "Z"} />
          <rect x={x - 3} y={base - bh - bwid * 0.42 - 42} width={6} height={44} />
        </g>,
      );
    };
    const minaret = (x: number, hgt: number, key: string): void => {
      sky.push(
        <g key={key} fill={col}>
          <rect x={x - 12} y={base - hgt} width={24} height={hgt} />
          <rect x={x - 22} y={base - hgt * 0.72} width={44} height={10} />
          <path d={"M" + (x - 14) + " " + f2(base - hgt) + "L" + x + " " + f2(base - hgt - 70) + "L" + (x + 14) + " " + f2(base - hgt) + "Z"} />
        </g>,
      );
    };
    const items = flip ? [0.82, 0.9, 0.62, 0.7] : [0.18, 0.1, 0.38, 0.3];
    minaret(W * items[1], 330, "m1");
    dome(W * items[0], 300, 120, "d1");
    minaret(W * items[3], 250, "m2");
    dome(W * items[2], 200, 90, "d2");
    sky.push(<rect key="ground" x={0} y={base - 60} width={W} height={60} fill={col} />);
  }
  const lanternX = tipX;
  return (
    <>
      {nightBg(v)}
      {stars(v, t, 90, 0.8)}
      {halo("c", cx0, cy0, R * 2.2, v.c[1], 0.22 + 0.16 * glowK)}
      <defs>
        <mask id="cm">
          <rect width={W} height={H} fill="#fff" />
          <circle cx={f2(cx0 + sgn * d)} cy={f2(cy0)} r={f2(rr)} fill="#000" />
        </mask>
      </defs>
      <circle cx={f2(cx0)} cy={f2(cy0)} r={f2(R)} fill={v.c[2]} mask="url(#cm)" />
      <circle cx={f2(cx0)} cy={f2(cy0)} r={f2(R * 0.93)} fill="none" stroke={shade(v.c[2], 0.35)} strokeWidth={3} strokeOpacity={0.4} mask="url(#cm)" />
      {halo("lc", lanternX, tipY + chain + lh * 0.5, lh * 0.9, v.c[1], 0.3 + 0.25 * light)}
      <g transform={"translate(" + f2(lanternX) + " " + f2(tipY) + ") rotate(" + f2(ang) + ")"}>
        <line x1={0} y1={0} x2={0} y2={chain} stroke={v.c[0]} strokeWidth={4} />
        <g transform={"translate(0 " + chain + ")"}>{lanternOf(v, "c", lh * 0.55, lh, light)}</g>
      </g>
      {sky}
      {bokeh(v, t, 14)}
      {vignette()}
    </>
  );
};

const stringLights = (v: Variant, t: number): React.ReactNode => {
  const strands = opt(v, "strands", 3);
  const per = opt(v, "per", 9);
  const r = mulberry32(v.seed + 3);
  const items: React.ReactNode[] = [];
  const halos: React.ReactNode[] = [];
  const lines: React.ReactNode[] = [];
  for (let s = 0; s < strands; s++) {
    const y0 = 40 + s * 190;
    const sag = 110 + s * 20;
    const P0: [number, number] = [-80, y0];
    const P1: [number, number] = [W / 2, y0 + sag * 2];
    const P2: [number, number] = [W + 80, y0 + 30];
    const B = (u: number): [number, number] => [
      (1 - u) * (1 - u) * P0[0] + 2 * u * (1 - u) * P1[0] + u * u * P2[0],
      (1 - u) * (1 - u) * P0[1] + 2 * u * (1 - u) * P1[1] + u * u * P2[1],
    ];
    lines.push(<path key={"l" + s} d={"M" + P0[0] + " " + P0[1] + "Q" + P1[0] + " " + P1[1] + " " + P2[0] + " " + P2[1]} fill="none" stroke={v.c[0]} strokeWidth={3} />);
    for (let i = 0; i < per; i++) {
      const [ax, ay] = B((i + 0.6) / (per + 0.2));
      const lh = 120 + r() * 50;
      const ph = r();
      const light = flick(t, ph);
      halos.push(<g key={"hs" + s + "_" + i}>{halo("s" + s + "_" + i, ax, ay + 20 + lh * 0.55, lh * 1.05, v.c[1], 0.3 + 0.25 * light)}</g>);
      items.push(
        <g key={s + "_" + i} transform={"translate(" + f2(ax) + " " + f2(ay) + ") rotate(" + f2(4 * wave(t, 1, ph)) + ")"}>
          <line x1={0} y1={0} x2={0} y2={22} stroke={v.c[0]} strokeWidth={2} />
          <g transform="translate(0 22)">{lanternOf(v, "s" + s + "_" + i, lh * 0.55, lh, light, {simple: true, panels: 2})}</g>
        </g>,
      );
    }
  }
  return (
    <>
      {nightBg(v)}
      {stars(v, t, 40, 0.9)}
      {bokeh(v, t, 34)}
      {halos}
      {lines}
      {items}
      {vignette()}
    </>
  );
};

const cluster = (v: Variant, t: number): React.ReactNode => {
  const heights = [430, 590, 400, 500, 350];
  const xs = [0.2, 0.37, 0.55, 0.72, 0.87];
  const count = opt(v, "count", 4);
  const base = H * 0.84;
  const items: React.ReactNode[] = [];
  const glows: React.ReactNode[] = [];
  const reflect: React.ReactNode[] = [];
  const order = count === 3 ? [0, 1, 3] : count === 5 ? [0, 1, 2, 3, 4] : [0, 1, 3, 4];
  order.forEach((k, i) => {
    const lh = heights[k];
    const x = W * xs[k];
    const light = flick(t, i * 0.21);
    glows.push(<g key={"g" + i}>{halo("k" + i, x, base - lh * 0.5, lh * 0.95, v.c[1], 0.3 + 0.25 * light)}</g>);
    reflect.push(<ellipse key={"r" + i} cx={f2(x)} cy={f2(base + 18)} rx={f2(lh * 0.42)} ry={f2(lh * 0.06)} fill={v.c[1]} fillOpacity={0.18 + 0.2 * light} />);
    items.push(
      <g key={i} transform={"translate(" + f2(x) + " " + f2(base - lh) + ")"}>
        {lanternOf(v, "k" + i, lh * 0.55, lh, light, {standing: true, cap: i % 2 === 0 ? "cone" : "dome"})}
      </g>,
    );
  });
  const sp = mulberry32(v.seed + 41);
  const sparks: React.ReactNode[] = [];
  for (let i = 0; i < 36; i++) {
    const x = sp() * W;
    const y0 = sp() * H;
    const y = mod(y0 - H * t, H);
    sparks.push(<circle key={i} cx={f2(x + 10 * wave(t, 1, sp()))} cy={f2(y)} r={f2(2 + sp() * 3)} fill={v.c[4]} fillOpacity={0.15 + 0.4 * sp()} />);
  }
  return (
    <>
      {nightBg(v)}
      {stars(v, t, 50, 0.55)}
      {bokeh(v, t, 20)}
      <rect x={0} y={base} width={W} height={H - base} fill={shade(v.bg, -0.45)} />
      {glows}
      {reflect}
      {items}
      {sparks}
      {vignette()}
    </>
  );
};

export const ramadanLanternsEngine = (v: Variant, t: number): React.ReactNode => {
  switch (v.mode) {
    case "hero":
      return hero(v, t);
    case "garland":
      return garland(v, t);
    case "projection":
      return projection(v, t);
    case "crescent":
      return crescentScene(v, t);
    case "strings":
      return stringLights(v, t);
    default:
      return cluster(v, t);
  }
};
