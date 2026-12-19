import React, { useEffect, useMemo, useRef } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const COMPOSITION_ID = "CyberneticPulseGrid";

export interface CyberneticPulseGridProps {
  backgroundMode?: "chroma" | "transparent" | "ambient";
  seed?: number;
}

interface NodePoint {
  x0: number;
  y0: number;
  z0: number;
  phase: number;
  speed: number;
  radius: number;
  isHub: boolean;
}

interface SparkParticle {
  x0: number;
  y0: number;
  ampX: number;
  ampY: number;
  freq: number;
  phase: number;
  size: number;
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function lerpColor(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const b = Math.round(lerp(b1, b2, t));
  return `rgb(${r}, ${g}, ${b})`;
}

export const CyberneticPulseGrid: React.FC<CyberneticPulseGridProps> = ({
  backgroundMode = "chroma",
  seed = 202604,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const sceneData = useMemo(() => {
    const rand = createSeededRandom(seed);

    // Layer 2: 120 background depth micro-nodes
    const depthNodes: NodePoint[] = Array.from({ length: 120 }, () => {
      const bias = Math.pow(rand(), 0.72);
      const x0 = lerp(width * 0.08, width * 0.96, bias * 0.65 + rand() * 0.35);
      const y0 = lerp(height * 0.06, height * 0.96, rand());
      return {
        x0,
        y0,
        z0: lerp(-180, 140, rand()),
        phase: rand() * Math.PI * 2,
        speed: 1 + Math.floor(rand() * 2),
        radius: lerp(2.2, 5.2, rand()),
        isHub: false,
      };
    });

    // Layer 3: 40 primary focal nodes biased toward lower-right quadrant
    const primaryNodes: NodePoint[] = Array.from({ length: 40 }, (_, i) => {
      const u = rand();
      const v = rand();
      const quadrantBiasX = Math.pow(u, 0.58);
      const quadrantBiasY = Math.pow(v, 0.62);
      const x0 =
        i === 0
          ? width * 0.62
          : lerp(width * 0.14, width * 0.92, quadrantBiasX);
      const y0 =
        i === 0
          ? height * 0.58
          : lerp(height * 0.18, height * 0.9, quadrantBiasY);
      return {
        x0,
        y0,
        z0: i === 0 ? 0 : lerp(-90, 90, rand()),
        phase: rand() * Math.PI * 2,
        speed: 1 + Math.floor(rand() * 2),
        radius: i === 0 ? 11 : lerp(4.5, 8.5, rand()),
        isHub: i < 5,
      };
    });

    // Layer 5: 60 floating foreground micro-sparks
    const sparks: SparkParticle[] = Array.from({ length: 60 }, () => ({
      x0: rand() * width,
      y0: rand() * height,
      ampX: lerp(18, 65, rand()),
      ampY: lerp(14, 52, rand()),
      freq: 1 + Math.floor(rand() * 2),
      phase: rand() * Math.PI * 2,
      size: lerp(1.6, 4.0, rand()),
    }));

    return { depthNodes, primaryNodes, sparks };
  }, [seed, width, height]);

  // Deterministic loop phase [0, 2*PI) so Frame 0 and Frame 300 match identically
  const loopTheta = (frame / durationInFrames) * Math.PI * 2;
  const sinLoop = Math.sin(loopTheta);
  const cosLoop = Math.cos(loopTheta);

  // Seamless fade-in envelope for F0-F30 ignition while preserving loop continuity
  const birthSpring = spring({
    frame: Math.min(frame, 30),
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });
  const loopFade = interpolate(
    frame,
    [0, 12, durationInFrames - 12, durationInFrames],
    [0.2, 1, 1, 0.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // F30-F60 vector extension progress
  const vectorExtend = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.linear,
  });

  // F60-F105 harmonic displacement ramp; F240-F270 return toward baseline
  const waveRampIn = interpolate(frame, [60, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const waveRampOut = interpolate(frame, [240, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const displacementEnvelope = Math.min(waveRampIn, waveRampOut);

  // F120 major energy shockwave ring (r: 0 -> 800px) with loop dissipation by F300
  const pulseActive = interpolate(
    frame,
    [105, 120, 195, 295],
    [0, 1, 0.65, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const pulseRadius = interpolate(frame, [120, 195], [0, 800], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });

  // F150-F195 3D rotation climax, converging back to 0 at F300
  const rotPeak = interpolate(
    frame,
    [150, 195, 240, 295],
    [0, 1, 0.35, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const rotYDeg = rotPeak * 15 * sinLoop;
  const rotZDeg = rotPeak * 8 * cosLoop;

  // F195-F240 rapid stroke oscillation returning to 2.0px baseline
  const packetEnvelope = interpolate(
    frame,
    [195, 210, 240, 275],
    [0, 1, 0.4, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const packetOsc = (Math.sin(frame * 0.85) + 1) * 0.5;
  const baselineStroke = lerp(2.0, lerp(1.5, 4.5, packetOsc), packetEnvelope);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const { depthNodes, primaryNodes, sparks } = sceneData;

    // Layer 2: Background depth nodes with Gaussian blur
    ctx.save();
    ctx.filter = "blur(8px)";
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < depthNodes.length; i++) {
      const n = depthNodes[i];
      const dx = Math.cos(loopTheta * n.speed + n.phase) * 28 * displacementEnvelope;
      const dy =
        Math.sin(loopTheta * n.speed + n.phase + n.x0 * 0.005) *
        32 *
        displacementEnvelope;
      const x = n.x0 + dx;
      const y = n.y0 + dy;
      const alpha = (0.22 + 0.14 * Math.sin(loopTheta + n.phase)) * loopFade;

      ctx.beginPath();
      ctx.arc(x, y, n.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
    ctx.restore();

    // Compute displaced coordinates for Layer 3 primary nodes
    const computedPrimary = primaryNodes.map((n, idx) => {
      const harmonicY =
        Math.sin(loopTheta + n.x0 * 0.005) * 45 * displacementEnvelope;
      const waveY =
        Math.sin(frame * 0.05 + n.x0 * 0.01) * 60 * displacementEnvelope * 0.35;
      const hubScale = idx === 0 ? birthSpring : lerp(0.55, 1, birthSpring);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const x = cx + (n.x0 - cx) * hubScale;
      const y = cy + (n.y0 - cy) * hubScale + harmonicY + waveY;
      return { ...n, x, y, hubScale };
    });

    const hub = computedPrimary[0];
    const maxDist = 350;

    // Layer 3: Proximity vector mesh
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < computedPrimary.length; i++) {
      const a = computedPrimary[i];
      for (let j = i + 1; j < computedPrimary.length; j++) {
        const b = computedPrimary[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= maxDist) continue;

        const proximity = clamp01(1 - dist / maxDist);
        const extendFactor =
          frame < 30 ? 0 : i === 0 || j === 0 ? vectorExtend : vectorExtend * 0.85;
        if (extendFactor <= 0) continue;

        const endX = a.x + dx * extendFactor;
        const endY = a.y + dy * extendFactor;

        const midX = (a.x + b.x) * 0.5;
        const midY = (a.y + b.y) * 0.5;
        const distFromPulse = Math.abs(Math.hypot(midX - hub.x, midY - hub.y) - pulseRadius);
        const violetInfluence = clamp01(1 - distFromPulse / 180) * pulseActive;

        const baseColor = lerpColor("#0A2540", "#00E5FF", proximity);
        const strokeColor = lerpColor(baseColor, "#7B2CBF", violetInfluence);
        const strokeWidth = clamp01(proximity) * 2.0 + baselineStroke * 0.55;
        const alpha = proximity * 0.85 * extendFactor * loopFade;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = strokeColor;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(0.5, Math.min(4.5, strokeWidth));
        ctx.stroke();
      }
    }

    // Primary node halos & cores
    ctx.globalAlpha = 1;
    for (let i = 0; i < computedPrimary.length; i++) {
      const n = computedPrimary[i];
      const scaleFactor = i === 0 ? birthSpring : lerp(0.25, 1, birthSpring);
      const r = n.radius * scaleFactor;
      if (r <= 0.1) continue;

      const grad = ctx.createRadialGradient(n.x, n.y, r * 0.15, n.x, n.y, r * 3.4);
      grad.addColorStop(0, "rgba(0, 240, 255, 0.95)");
      grad.addColorStop(0.45, "rgba(0, 229, 255, 0.35)");
      grad.addColorStop(1, "rgba(0, 240, 255, 0)");

      ctx.beginPath();
      ctx.arc(n.x, n.y, r * 3.4, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(n.x, n.y, r * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = "#00F0FF";
      ctx.fill();
    }

    // Layer 4: Concentric energy shockwave rings
    if (pulseActive > 0.01 && pulseRadius > 1) {
      for (let ringIdx = 0; ringIdx < 3; ringIdx++) {
        const r = Math.max(0, pulseRadius - ringIdx * 72);
        const ringAlpha = pulseActive * (1 - ringIdx * 0.28) * 0.85 * loopFade;
        if (ringAlpha <= 0.01) continue;

        ctx.beginPath();
        ctx.arc(hub.x, hub.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(123, 44, 191, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(1.5, 7 - ringIdx * 1.8);
        ctx.stroke();
      }
    }

    // Layer 5: Floating foreground micro-sparks
    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      const sx = s.x0 + Math.cos(loopTheta * s.freq + s.phase) * s.ampX;
      const sy = s.y0 + Math.sin(loopTheta * s.freq + s.phase) * s.ampY;
      const sparkAlpha = (0.45 + 0.4 * Math.sin(loopTheta + s.phase)) * loopFade;

      ctx.beginPath();
      ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 240, 255, ${sparkAlpha.toFixed(3)})`;
      ctx.fill();
    }

    ctx.restore();
  }, [
    sceneData,
    frame,
    width,
    height,
    loopTheta,
    birthSpring,
    vectorExtend,
    displacementEnvelope,
    pulseActive,
    pulseRadius,
    baselineStroke,
    loopFade,
  ]);

  const bgStyle: React.CSSProperties =
    backgroundMode === "transparent"
      ? { backgroundColor: "transparent" }
      : backgroundMode === "ambient"
        ? {
            background:
              "radial-gradient(circle at 62% 58%, rgba(16, 8, 38, 0.15) 0%, #05050a 100%)",
          }
        : { backgroundColor: "#00FF00" };

  return (
    <AbsoluteFill style={{ ...bgStyle, overflow: "hidden" }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `perspective(2200px) rotate3d(0, 1, 0, ${rotYDeg.toFixed(
            3
          )}deg) rotateZ(${rotZDeg.toFixed(3)}deg) rotate(-30deg) scale(1.22)`,
          transformOrigin: "62% 58%",
        }}
      >
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          style={{
            width: "100%",
            height: "100%",
            display: "block",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export default CyberneticPulseGrid;