import React from "react";
import {Composition} from "remotion";

type GreenScreenModule = {
  default: React.ComponentType;
  durationInFrames?: number;
  fps?: number;
  width?: number;
  height?: number;
};

type WebpackAssetContext = {
  keys: () => string[];
  (key: string): GreenScreenModule;
};

// Remotion's Webpack bundler supplies require.context.
// New .tsx files placed in ./green-screen are discovered automatically.
// @ts-expect-error Webpack-specific require.context is injected by Remotion's bundler.
const greenScreenContext = require.context("./green-screen", false, /\.tsx$/) as WebpackAssetContext;

const greenScreenAssets = greenScreenContext.keys().sort().map((filePath) => {
  const module = greenScreenContext(filePath);
  const id = filePath.replace(/^\.\//, "").replace(/\.tsx$/, "");

  if (!/^[A-Za-z][A-Za-z0-9_-]*$/.test(id)) {
    throw new Error(`Invalid green-screen asset filename: ${filePath}`);
  }

  if (typeof module.default !== "function") {
    throw new Error(`Green-screen asset ${filePath} must have a default-exported React component.`);
  }

  return {
    id,
    component: module.default,
    durationInFrames: module.durationInFrames ?? 300,
    fps: module.fps ?? 30,
    width: module.width ?? 3840,
    height: module.height ?? 2160,
  };
});

export const GreenScreenAutoRegistry: React.FC = () => (
  <>
    {greenScreenAssets.map((asset) => (
      <Composition
        key={asset.id}
        id={asset.id}
        component={asset.component}
        durationInFrames={asset.durationInFrames}
        fps={asset.fps}
        width={asset.width}
        height={asset.height}
      />
    ))}
  </>
);
