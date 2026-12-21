import React from "react";
import type {Variant} from "../catalog";
import {H, TAU, W, cyc, f2, mod, mulberry32, opt, shade, stepEase, wave, wave01} from "../lib/core";
import {ptsToStr, spikeStar} from "../lib/geom";

/* ============================== MEMPHIS ============================== */

const squigglePts = (s: number): string => {
  const n = 26;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const x = -s + (i * 2 * s) / n;
    const y = Math.sin((i / n) * TAU * 2.2) * s * 0.32;
    d += (i === 0 ? "M" : "L") + f2(x) + " " + f2(y);
  }
  return d;
};

const shapeNode = (kind: string, s: number, col: string): React.ReactNode => {
  switch (kind) {
    case "circle":
      return <circle r={s * 0.8} fill={col} />;
    case "ring":
      return <circle r={s * 0.7} fill="none" stroke={col} strokeWidth={s * 0.3} />;
    case "tri":
      return <polygon points={"0," + -s + " " + s * 0.95 + "," + s * 0.7 + " " + -s * 0.95 + "," + s * 0.7} fill={col} />;
    case "squiggle":
      return <path d={squigglePts(s)} fill="none" stroke={col} strokeWidth={s * 0.2} strokeLinecap="round" strokeLinejoin="round" />;
    case "zig":
      return (
        <path
          d={"M" + -s + " " + s * 0.3 + "L" + -s * 0.5 + " " + -s * 0.3 + "L0 " + s * 0.3 + "L" + s * 0.5 + " " + -s * 0.3 + "L" + s + " " + s * 0.3}
          fill="none" stroke={col} strokeWidth={s * 0.2} strokeLinecap="round" strokeLinejoin="round"
        />
      );
    case "plus":
      return (
        <g fill={col}>
          <rect x={-s * 0.17} y={-s * 0.8} width={s * 0.34} height={s * 1.6} />
          <rect x={-s * 0.8} y={-s * 0.17} width={s * 1.6} height={s * 0.34} />
        </g>
      );
    case "half":
      return <path d={"M" + -s * 0.9 + " " + s * 0.4 + "A" + s * 0.9 + " " + s * 0.9 + " 0 0 1 " + s * 0.9 + " " + s * 0.4 + "Z"} fill={col} />;
    case "dots": {
      const dots: React.ReactNode[] = [];
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) dots.push(<circle key={a + "_" + b} cx={a * s * 0.5} cy={b * s * 0.5} r={s * 0.11} fill={col} />);
      return <g>{dots}</g>;
    }
    case "bars":
      return (
        <g stroke={col} strokeWidth={s * 0.17}>
          {[-0.6, -0.2, 0.2, 0.6].map((y) => (
            <line key={y} x1={-s * 0.8} y1={y * s} x2={s * 0.8} y2={y * s} />
          ))}
        </g>
      );
    case "arc":
      return <path d={"M" + -s + " 0A" + s + " " + s + " 0 0 1 0 " + -s} fill="none" stroke={col} strokeWidth={s * 0.3} strokeLinecap="butt" />;
    case "sq":
      return <rect x={-s * 0.7} y={-s * 0.7} width={s * 1.4} height={s * 1.4} fill={col} />;
    default: // dia
      return <rect x={-s * 0.55} y={-s * 0.55} width={s * 1.1} height={s * 1.1} fill={col} transform="rotate(45)" />;
  }
};

export const memphis = (v: Variant, t: number): React.ReactNode => {
  const r = mulberry32(v.seed);
  const kinds = String(opt(v, "shapes", "circle,tri")).split(",");
  const count = Math.round(opt(v, "count", 40) * 1.4);
  const motion = String(opt(v, "motion", "drift"));
  const palette = v.c.slice(0, 5).filter((c) => c.toLowerCase() !== v.bg.toLowerCase());
  const nodes: React.ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const kind = kinds[Math.floor(r() * kinds.length)];
    const s = 34 + Math.pow(r(), 1.3) * 84;
    const col = palette[Math.floor(r() * palette.length)];
    const x0 = r() * W;
    const y0 = r() * H;
    const rot0 = r() * 360;
    const ph = r();
    const spinK = [-1, 0, 1][Math.floor(r() * 3)];
    let mx = 0;
    let my = 0;
    if (motion === "drift") mx = s < 50 ? 2 : 1;
    if (motion === "diag") {
      mx = s < 50 ? 2 : 1;
      my = -1;
    }
    const x = mod(x0 + mx * W * t, W) + (motion === "bob" ? 16 * wave(t, 1, ph + 0.25) : 0);
    const y = mod(y0 + my * H * t, H) + (motion === "bob" ? 28 * wave(t, 1, ph) : 0);
    let rot = rot0 + spinK * 360 * t;
    if (motion === "spin") rot = rot0 + (spinK === 0 ? 1 : spinK) * (i % 2 === 0 ? 360 : -360) * t;
    if (motion === "bob") rot = rot0 + 18 * wave(t, 1, ph + 0.5);
    const sc = 1 + (motion === "spin" ? 0.16 : 0.07) * wave(t, 1, ph);
    const m = s * 1.9;
    for (const ox of [-W, 0, W]) {
      const X = x + ox;
      if (X < -m || X > W + m) continue;
      for (const oy of [-H, 0, H]) {
        const Y = y + oy;
        if (Y < -m || Y > H + m) continue;
        nodes.push(
          <g key={i + "_" + ox + "_" + oy} transform={"translate(" + f2(X) + " " + f2(Y) + ") rotate(" + f2(rot) + ") scale(" + f2(sc) + ")"}>
            {shapeNode(kind, s, col)}
          </g>,
        );
      }
    }
  }
  const dotCol = shade(v.bg, v.tone === "dark" ? 0.14 : -0.1);
  return (
    <>
      {opt(v, "dots", 0) === 1 ? (
        <>
          <defs>
            <pattern id="mdots" width={64} height={64} patternUnits="userSpaceOnUse" patternTransform={"translate(" + f2(128 * t) + " 0)"}>
              <circle cx={32} cy={32} r={4.5} fill={dotCol} />
            </pattern>
          </defs>
          <rect width={W} height={H} fill="url(#mdots)" />
        </>
      ) : null}
      {nodes}
    </>
  );
};

/* ============================== BAUHAUS ============================== */

const bauShape = (kind: string, cs: number, col: string): React.ReactNode => {
  const h = cs / 2;
  switch (kind) {
    case "qc":
      return <path d={"M" + -h + " " + h + "L" + h + " " + h + "A" + cs + " " + cs + " 0 0 0 " + -h + " " + -h + "Z"} fill={col} />;
    case "hc":
      return <path d={"M" + -h + " " + h + "A" + h + " " + h + " 0 0 1 " + h + " " + h + "Z"} fill={col} />;
    case "ci":
      return <circle r={h * 0.82} fill={col} />;
    case "tr":
      return <path d={"M" + -h + " " + -h + "L" + h + " " + h + "L" + -h + " " + h + "Z"} fill={col} />;
    case "ring":
      return <circle r={h * 0.66} fill="none" stroke={col} strokeWidth={cs * 0.17} />;
    case "bar":
      return <rect x={-h} y={-h} width={cs} height={h} fill={col} />;
    default: // stripes
      return (
        <g fill={col}>
          <rect x={-h} y={-h} width={cs} height={cs * 0.2} />
          <rect x={-h} y={-cs * 0.1} width={cs} height={cs * 0.2} />
          <rect x={-h} y={h - cs * 0.2} width={cs} height={cs * 0.2} />
        </g>
      );
  }
};

export const bauhaus = (v: Variant, t: number): React.ReactNode => {
  const cs = opt(v, "cell", 120);
  const motion = String(opt(v, "motion", "flip"));
  const delayMode = String(opt(v, "delay", "diag"));
  const rest = opt(v, "rest", 0) === 1; // still images: every tile settled, nothing mid-flip
  const cols = Math.ceil(W / cs);
  const rows = Math.ceil(H / cs);
  const ox = (W - cols * cs) / 2;
  const oy = (H - rows * cs) / 2;
  const kinds = ["qc", "hc", "ci", "tr", "ring", "bar", "st", "qc", "ci", "hc"];
  const r = mulberry32(v.seed);
  const strong = v.c.slice(0, 4);
  const nodes: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++) {
    const dir = j % 2 === 0 ? 1 : -1;
    const slideM = 1;
    for (let i = 0; i < cols; i++) {
      const kind = kinds[Math.floor(r() * kinds.length)];
      const bgIdx = r();
      const cellBg = bgIdx < 0.34 ? strong[Math.floor(r() * strong.length)] : v.bg;
      let col = strong[Math.floor(r() * strong.length)];
      if (col.toLowerCase() === cellBg.toLowerCase()) col = strong[(strong.indexOf(col) + 1) % strong.length];
      if (col.toLowerCase() === cellBg.toLowerCase()) col = strong[(strong.indexOf(col) + 2) % strong.length];
      const rot0 = Math.floor(r() * 4) * 90;
      const hashDelay = r();
      const delay = delayMode === "hash" ? hashDelay * 1.5 : (i + j) / (cols + rows) * 1.5;
      let rot = rot0;
      let sc = 1;
      let x = ox + i * cs + cs / 2;
      const y = oy + j * cs + cs / 2;
      if (rest) {
        // settled pose
      } else if (motion === "flip") {
        const p = 4 * t + delay * 2;
        const a = rot0 + 90 * stepEase(p);
        rot = a;
        const rad = (a * Math.PI) / 180;
        sc = 1 / (Math.abs(Math.cos(rad)) + Math.abs(Math.sin(rad)));
      } else if (motion === "wave") {
        sc = 0.58 + 0.42 * wave01(t, 2, -(i + j) / 14);
        rot = rot0 + 90 * wave01(t, 1, -(i + j) / 20);
      } else if (motion === "slide") {
        x = ox + mod(i * cs + cs / 2 + dir * slideM * (cols * cs) * t, cols * cs);
      }
      const total = cols * cs;
      const xs = motion === "slide" ? [x, x - total] : [x];
      xs.forEach((X, k) => {
        if (X < -cs || X > W + cs) return;
        nodes.push(
          <g key={i + "_" + j + "_" + k} transform={"translate(" + f2(X) + " " + f2(y) + ")"}>
            <rect x={-cs / 2} y={-cs / 2} width={cs + 0.6} height={cs + 0.6} fill={cellBg} />
            <g transform={"rotate(" + f2(rot) + ") scale(" + f2(sc) + ")"}>{bauShape(kind, cs, col)}</g>
          </g>,
        );
      });
    }
  }
  return <>{nodes}</>;
};

/* ============================== ART DECO ============================== */

export const decoFan = (v: Variant, t: number): React.ReactNode => {
  const s = opt(v, "cell", 160);
  const rings = opt(v, "rings", 5);
  const motion = String(opt(v, "motion", "scroll"));
  const [gold, deep, light, bg, dim] = v.c;
  const off = motion === "scroll" ? 2 * s * t : 0;
  const cols = Math.ceil(W / s) + 5;
  const rowsN = Math.ceil(H / s) + 3;
  const nodes: React.ReactNode[] = [];
  for (let j = -1; j < rowsN; j++) {
    for (let i = -3; i < cols; i++) {
      const x = i * s + off;
      const y = j * s;
      const tl = mod(i + j, 2) === 0;
      const cx = tl ? x : x + s;
      const cy = tl ? y : y + s;
      const sg = tl ? 1 : -1;
      nodes.push(<rect key={"b" + i + "_" + j} x={x} y={y} width={s + 0.5} height={s + 0.5} fill={mod(i + j, 2) === 0 ? bg : shade(bg, 0.07)} />);
      for (let k = rings; k >= 1; k--) {
        const rr = (s * k) / rings;
        const d = "M" + f2(cx) + " " + f2(cy) + "L" + f2(cx + sg * rr) + " " + f2(cy) + "A" + f2(rr) + " " + f2(rr) + " 0 0 1 " + f2(cx) + " " + f2(cy + sg * rr) + "Z";
        const glow = motion === "shimmer" ? wave01(t, 1, -(i + j) * 0.045 - k * 0.07) : 0.3;
        const fill = k % 2 === 0 ? mixBand(deep, gold, 0.1 + 0.42 * glow) : mixBand(deep, light, 0.04 + 0.22 * glow);
        nodes.push(<path key={"f" + i + "_" + j + "_" + k} d={d} fill={fill} stroke={gold} strokeWidth={1.6} strokeOpacity={0.5 + 0.5 * glow} />);
      }
      for (let a = 1; a < 5; a++) {
        const ang = (a / 5) * (Math.PI / 2);
        nodes.push(
          <line key={"r" + i + "_" + j + "_" + a} x1={cx} y1={cy} x2={f2(cx + sg * s * Math.cos(ang))} y2={f2(cy + sg * s * Math.sin(ang))} stroke={dim} strokeWidth={1.2} strokeOpacity={0.55} />,
        );
      }
    }
  }
  return <>{nodes}</>;
};

const mixBand = (a: string, b: string, k: number): string => cyc([a, b], k * 0.5);

export const decoSunburst = (v: Variant, t: number): React.ReactNode => {
  const n = opt(v, "rays", 48);
  const ringsN = opt(v, "rings", 6);
  const motion = String(opt(v, "motion", "rotate"));
  const [gold, deep, light, bg, dim] = v.c;
  const cx = W / 2;
  const cy = H / 2;
  const R = 1320;
  const rot = (720 / n) * t;
  const wedges: string[] = [];
  for (let i = 0; i < n / 2; i++) {
    const a0 = (i * 2 * Math.PI) / (n / 2);
    const a1 = a0 + (2 * Math.PI) / n;
    wedges.push("M0 0L" + f2(R * Math.cos(a0)) + " " + f2(R * Math.sin(a0)) + "L" + f2(R * Math.cos(a1)) + " " + f2(R * Math.sin(a1)) + "Z");
  }
  const spokes: string[] = [];
  for (let i = 0; i < n; i++) spokes.push("M0 0L" + f2(R * Math.cos((i * 2 * Math.PI) / n)) + " " + f2(R * Math.sin((i * 2 * Math.PI) / n)));
  const ringEls: React.ReactNode[] = [];
  for (let i = 0; i < ringsN; i++) {
    const base = 120 + i * (440 / ringsN) * 1.5 + i * i * 6;
    const rr = base * (1 + (motion === "pulse" ? 0.035 * wave(t, 1, i * 0.11) : 0));
    const dir = i % 2 === 0 ? 1 : -1;
    ringEls.push(<circle key={"a" + i} cx={0} cy={0} r={f2(rr)} fill="none" stroke={gold} strokeWidth={i % 2 === 0 ? 7 : 3} />);
    ringEls.push(
      <circle key={"b" + i} cx={0} cy={0} r={f2(rr + 14)} fill="none" stroke={light} strokeWidth={3} pathLength={100}
        strokeDasharray="1.2 2.8" strokeDashoffset={f2(-4 * dir * t * (1 + (i % 2)))} />,
    );
  }
  const medal = (
    <g transform="scale(1.7)">
      <circle r={96} fill={deep} stroke={gold} strokeWidth={6} />
      <polygon points={ptsToStr(spikeStar(12, 84, 46, (30 * t * Math.PI) / 180))} fill={gold} />
      <circle r={30} fill={bg} stroke={light} strokeWidth={3} />
      <circle r={10} fill={light} />
    </g>
  );
  return (
    <>
      <defs>
        <radialGradient id="dsv" cx="50%" cy="50%" r="75%">
          <stop offset="0%" stopColor={bg} stopOpacity={0} />
          <stop offset="100%" stopColor={bg} stopOpacity={0.82} />
        </radialGradient>
      </defs>
      <g transform={"translate(" + cx + " " + cy + ")"}>
        <g transform={"rotate(" + f2(rot) + ")"}>
          <path d={wedges.join("")} fill={gold} fillOpacity={0.2} />
          <path d={wedges.join("")} fill={light} fillOpacity={0.06} transform={"rotate(" + 360 / n + ")"} />
          <path d={spokes.join("")} stroke={gold} strokeWidth={1.8} strokeOpacity={0.55} fill="none" />
        </g>
        {ringEls}
        {medal}
      </g>
      <rect width={W} height={H} fill="url(#dsv)" />
    </>
  );
};

export const decoChevron = (v: Variant, t: number): React.ReactNode => {
  const P = opt(v, "period", 70);
  const m = opt(v, "m", 3);
  const teeth = opt(v, "teeth", 4);
  const dir = String(opt(v, "motion", "up")) === "down" ? 1 : -1;
  const mirror = opt(v, "mirror", 0) === 1;
  const [a, b, c2, bg] = v.c;
  const zw = W / teeth;
  const zh = zw * 0.42;
  const layer = (mir: boolean, d: number): React.ReactNode[] => {
    const out: React.ReactNode[] = [];
    const scroll = d * m * P * t;
    for (let k = -8; k < Math.ceil(H / P) + m + 8; k++) {
      const y = k * P + scroll;
      if (y < -zh - 20 || y > H + zh + 20) continue;
      let pts = "";
      for (let i = -1; i <= teeth + 1; i++) {
        pts += (pts ? "L" : "M") + f2(i * zw) + " " + f2(y) + "L" + f2(i * zw + zw / 2) + " " + f2(y + zh);
      }
      pts += "L" + f2((teeth + 2) * zw) + " " + f2(y);
      const idx = mod(k, m);
      const col = [a, b, c2][idx % 3];
      out.push(<path key={"u" + k} d={pts} fill="none" stroke={bg} strokeWidth={idx === 0 ? 26 : 16} strokeLinejoin="miter" />);
      out.push(<path key={"v" + k} d={pts} fill="none" stroke={col} strokeWidth={idx === 0 ? 11 : 5} strokeLinejoin="miter" />);
      if (idx === 0) out.push(<path key={"w" + k} d={pts} fill="none" stroke={shade(col, 0.4)} strokeWidth={2} transform="translate(0 -9)" />);
    }
    return mir ? [<g key="m" transform={"translate(0 " + H + ") scale(1 -1)"} opacity={0.9}>{out}</g>] : out;
  };
  return (
    <>
      {layer(false, dir)}
      {mirror ? layer(true, dir) : null}
    </>
  );
};

export const decoLattice = (v: Variant, t: number): React.ReactNode => {
  const dx = opt(v, "dx", 130);
  const dy = opt(v, "dy", 200);
  const [gold, light, deep, bg, dim] = v.c;
  const lines: string[] = [];
  const orn: React.ReactNode[] = [];
  const cols = Math.ceil(W / dx) + 2;
  const rows = Math.ceil(H / dy) + 2;
  for (let j = -1; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      const x = i * dx;
      const y = j * dy;
      for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        lines.push("M" + f2(x) + " " + f2(y) + "L" + f2(x + (sx * dx) / 2) + " " + f2(y + (sy * dy) / 2));
      }
      const glow = wave01(t, 1, -(x / W) * 0.9 - (y / H) * 0.6);
      const sA = 1 + 0.18 * glow;
      orn.push(
        <g key={"a" + i + "_" + j} transform={"translate(" + f2(x) + " " + f2(y) + ") scale(" + f2(sA) + ")"}>
          <rect x={-22} y={-22} width={44} height={44} transform="rotate(45)" fill={bg} stroke={gold} strokeWidth={4} />
          <rect x={-11} y={-11} width={22} height={22} transform="rotate(45)" fill={deep} stroke={light} strokeWidth={2} strokeOpacity={0.4 + 0.6 * glow} />
          <circle r={5} fill={light} fillOpacity={0.35 + 0.65 * glow} />
        </g>,
      );
      const bx = x + dx / 2;
      const by = y + dy / 2;
      const g2 = wave01(t, 1, -(bx / W) * 0.9 - (by / H) * 0.6 + 0.2);
      orn.push(<circle key={"b" + i + "_" + j} cx={f2(bx)} cy={f2(by)} r={9 + 4 * g2} fill={bg} stroke={gold} strokeWidth={3} strokeOpacity={0.5 + 0.5 * g2} />);
    }
  }
  const d = lines.join("");
  return (
    <>
      <path d={d} stroke={gold} strokeWidth={8} fill="none" strokeOpacity={0.9} />
      <path d={d} stroke={bg} strokeWidth={3} fill="none" />
      {orn}
    </>
  );
};

/** Dispatch by variant.mode. */
export const memphisBauhausDecoEngine = (v: Variant, t: number): React.ReactNode => {
  switch (v.mode) {
    case "memphis":
      return memphis(v, t);
    case "bauhaus":
      return bauhaus(v, t);
    case "deco-fan":
      return decoFan(v, t);
    case "deco-sunburst":
      return decoSunburst(v, t);
    case "deco-chevron":
      return decoChevron(v, t);
    default:
      return decoLattice(v, t);
  }
};
