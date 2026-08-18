import path from 'path';
import webpack from "webpack";

import { buildWebpackConfig } from "./config/build/buildWebpackConfig";
import { BuildConfigPaths, BuildEnv } from "./config/build/types/config";

export default (env: BuildEnv) => {
  const paths: BuildConfigPaths = {
  entry: path.resolve(__dirname, "src", "index.tsx"),
  output: path.resolve(__dirname, "build"),
  htmlTemplate: path.resolve(__dirname, "public", "index.html"),
  src: path.resolve(__dirname, 'src'),
};

const mode = env.mode ||  'development';
const PORT = env.port || 3000;

const isDev = mode === 'development';

const config: webpack.Configuration = buildWebpackConfig({
  mode,
  paths,
  isDev,
  port: PORT,
});

  return config
};
