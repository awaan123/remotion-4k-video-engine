import React from "react";
import {AbsoluteFill, Composition, Folder, Still, useCurrentFrame, useVideoConfig} from "remotion";
import {GLOW_SCENES} from "./glowScenes";
import {GLOW_ASSETS, GLOW_PACK} from "./glowData";
import type {GlowAsset} from "./glowData";

/* ------------------------------------ Remotion wiring ------------------------------------ */

const GlowStage: React.FC<{a: GlowAsset; t: number; preview?: boolean}> = ({a, t, preview}) => (
  <AbsoluteFill style={{backgroundColor: a.kind === "vector" ? "#E9E9E9" : a.bg, overflow: "hidden"}}>
    <svg width="100%" height="100%" viewBox={"0 0 " + a.w + " " + a.h} preserveAspectRatio="xMidYMid slice" style={{position: "absolute", inset: 0}}>
      {preview ? <rect width={a.w} height={a.h} fill="#E9E9E9" /> : null}
      {GLOW_SCENES[a.scene](a, t)}
    </svg>
  </AbsoluteFill>
);

const videoComp = (a: GlowAsset): React.FC => {
  const C: React.FC = () => {
    const frame = useCurrentFrame();
    const {durationInFrames} = useVideoConfig();
    return <GlowStage a={a} t={frame / durationInFrames} />;
  };
  C.displayName = a.id;
  return C;
};
const stillComp = (a: GlowAsset): React.FC => {
  const C: React.FC = () => <GlowStage a={a} t={0} preview={a.kind === "vector"} />;
  C.displayName = a.id + "-Still";
  return C;
};

const BUILT = GLOW_ASSETS.map((a) => ({a, comp: a.kind === "video" ? videoComp(a) : stillComp(a)}));

/** Registers the OPP-01 pack: videos as loop compositions, images/designs/vector previews as stills. */
export const GlowCompositions: React.FC = () => (
  <Folder name={GLOW_PACK.folder}>
    {BUILT.map(({a, comp}) =>
      a.kind === "video" ? (
        <Composition key={a.id} id={a.id} component={comp} durationInFrames={300} fps={30} width={a.w * a.px} height={a.h * a.px} />
      ) : (
        <Still key={a.id} id={a.id + "-Still"} component={comp} width={a.w * a.px} height={a.h * a.px} />
      ),
    )}
  </Folder>
);
