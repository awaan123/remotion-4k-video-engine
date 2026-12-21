import React from "react";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";
import type {Variant} from "../catalog";
import {H, W, opt} from "./core";

/** An engine is a pure function of (variant, t). t runs 0..1 over one loop; engine(v, 1) must equal engine(v, 0). */
export type Engine = (v: Variant, t: number) => React.ReactNode;

export const PatternStage: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{backgroundColor: bg, overflow: "hidden"}}>
    <svg
      width="100%"
      height="100%"
      viewBox={"0 0 " + W + " " + H}
      preserveAspectRatio="xMidYMid slice"
      style={{position: "absolute", inset: 0}}
    >
      {children}
    </svg>
  </AbsoluteFill>
);

/** Wraps an engine + variant into a Remotion component driven only by useCurrentFrame(). */
export const makePattern = (engine: Engine, v: Variant): React.FC => {
  const Pattern: React.FC = () => {
    const frame = useCurrentFrame();
    const {durationInFrames} = useVideoConfig();
    const t = frame / durationInFrames;
    return <PatternStage bg={v.bg}>{engine(v, t)}</PatternStage>;
  };
  Pattern.displayName = v.id;
  return Pattern;
};

/** Still-image version of a variant: a fixed moment of the loop (variant option "stillT", default 0). */
export const makeStill = (engine: Engine, v: Variant): React.FC => {
  const resting: Variant = {...v, o: {...v.o, rest: 1}};
  const PatternStill: React.FC = () => <PatternStage bg={v.bg}>{engine(resting, opt(v, "stillT", 0))}</PatternStage>;
  PatternStill.displayName = v.id + "-Still";
  return PatternStill;
};
