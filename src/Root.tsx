import React from "react";
import {Composition} from "remotion";
import {Video} from "./Video";
import {CircleHighlightV01} from "./assets/CircleHighlightV01";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={Video}
        durationInFrames={300}
        fps={30}
        width={3840}
        height={2160}
      />
      <Composition
        id="CircleHighlightV01"
        component={CircleHighlightV01}
        durationInFrames={240}
        fps={30}
        width={3840}
        height={2160}
      />
    </>
  );
};
