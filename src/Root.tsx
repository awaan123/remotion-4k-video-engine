import React from "react";
import {Composition} from "remotion";
import {Video} from "./Video";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={Video}
        durationInFrames={600}
        fps={30}
        width={3840}
        height={2160}
      />
    </>
  );
};
