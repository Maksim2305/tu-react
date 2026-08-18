export type BuildMode = "development" | "production";

export interface BuildConfigPaths {
  entry: string;
  output: string;
  htmlTemplate: string;
  src: string;
}

export interface BuildEnv {
  mode: BuildMode;
  port: number;
}

export interface BuildConfig {
  mode: BuildMode;
  paths: BuildConfigPaths;
  isDev: boolean;
  port: number;
}
