import React from "react";
import {Composition, Folder, Still} from "remotion";
import {COLLECTIONS} from "./catalog";
import type {Collection} from "./catalog";
import {DURATION, FPS} from "./lib/core";
import {makePattern, makeStill} from "./lib/stage";
import type {Engine} from "./lib/stage";
import {memphisBauhausDecoEngine} from "./engines/memphisBauhausDeco";
import {islamicMoroccanEngine} from "./engines/islamicMoroccan";
import {ramadanLanternsEngine} from "./engines/ramadanLanterns";
import {GlowCompositions} from "./packs/glow";

const ENGINES: Record<string, Engine> = {
  "memphis-bauhaus-deco": memphisBauhausDecoEngine,
  "islamic-moroccan": islamicMoroccanEngine,
  "ramadan-lanterns": ramadanLanternsEngine,
};

type Entry = {id: string; component: React.FC; still: React.FC};
const BUILT: {col: Collection; entries: Entry[]}[] = COLLECTIONS.map((col) => ({
  col,
  entries: col.variants.map((v) => ({id: v.id, component: makePattern(ENGINES[col.key], v), still: makeStill(ENGINES[col.key], v)})),
}));

/** Registers every pattern composition (3840x2160, 30 fps, 10 s seamless loop) grouped by sub-niche. */
export const PatternCompositions: React.FC = () => (
  <>
    {BUILT.map(({col, entries}) => (
      <Folder key={col.key} name={col.folder}>
        {entries.map((e) => (
          <Composition key={e.id} id={e.id} component={e.component} durationInFrames={DURATION} fps={FPS} width={3840} height={2160} />
        ))}
      </Folder>
    ))}
    {BUILT.map(({col, entries}) => (
      <Folder key={col.key + "-stills"} name={col.folder + "-Stills"}>
        {entries.map((e) => (
          <Still key={e.id + "-Still"} id={e.id + "-Still"} component={e.still} width={3840} height={2160} />
        ))}
      </Folder>
    ))}
    <GlowCompositions />
  </>
);
