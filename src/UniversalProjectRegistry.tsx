import React from "react";
import {Composition, type CalculateMetadataFunction} from "remotion";

export type UniversalProjectConfig = {
  /** Unique Remotion composition ID: letters, numbers, and hyphens only. */
  id: string;
  durationInFrames?: number;
  fps?: number;
  width?: number;
  height?: number;
  defaultProps?: Record<string, unknown>;
  calculateMetadata?: CalculateMetadataFunction<Record<string, unknown>>;
};

type UniversalProjectModule = {
  default: React.ComponentType<any>;
  config: UniversalProjectConfig;
};

type WebpackProjectContext = {
  keys: () => string[];
  (key: string): UniversalProjectModule;
};

// Each project lives in src/projects/<project-name>/composition.tsx.
// @ts-ignore Webpack-specific require.context is injected by Remotion's bundler.
const projectContext = require.context("./projects", true, /\/composition\.tsx$/);

const projectModules = projectContext.keys().sort().map((filePath) => {
  const module = projectContext(filePath);
  const config = module.config;

  if (!config || typeof config !== "object") {
    throw new Error(`Universal project ${filePath} must export a named "config" object.`);
  }

  if (typeof config.id !== "string" || !/^[A-Za-z0-9-]+$/.test(config.id)) {
    throw new Error(
      `Invalid Remotion composition ID "${config.id}" in ${filePath}. Use letters, numbers, and hyphens only.`,
    );
  }

  if (typeof module.default !== "function") {
    throw new Error(`Universal project ${filePath} must default-export a React component.`);
  }

  const metadata = {
    durationInFrames: config.durationInFrames ?? 300,
    fps: config.fps ?? 30,
    width: config.width ?? 3840,
    height: config.height ?? 2160,
  };

  for (const [key, value] of Object.entries(metadata)) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new Error(`Invalid ${key} value for universal project "${config.id}" in ${filePath}.`);
    }
  }

  return {component: module.default, config, metadata, filePath};
});

const seenIds = new Set<string>();
for (const project of projectModules) {
  if (seenIds.has(project.config.id)) {
    throw new Error(`Duplicate universal Remotion composition ID: ${project.config.id}`);
  }
  seenIds.add(project.config.id);
}

/**
 * Automatically registers nested project composition files.
 * Existing hand-registered assets and the green-screen registry remain independent.
 */
export const UniversalProjectRegistry: React.FC = () => (
  <>
    {projectModules.map(({component, config, metadata}) => (
      <Composition
        key={config.id}
        id={config.id}
        component={component}
        durationInFrames={metadata.durationInFrames}
        fps={metadata.fps}
        width={metadata.width}
        height={metadata.height}
        defaultProps={config.defaultProps}
        calculateMetadata={config.calculateMetadata}
      />
    ))}
  </>
);
