import { BuildConfig } from "./types/config";
import webpack from "webpack";

import { buildResolvers } from "./buildResolvers";
import { buildLoaders } from "./buildLoaders";
import { buildPlugins } from "./buildPlugins";
import { buildDevServer } from "./buildDevServer";

export function buildWebpackConfig(config: BuildConfig): webpack.Configuration {
  const { mode, paths, isDev } = config;

  return {
    mode,
    entry: paths.entry,
    module: {
      rules: buildLoaders(config),
    },
    resolve: buildResolvers(config),
    plugins: buildPlugins(config),
    output: {
      filename: "[name].[contenthash].js",
      path: paths.output,
      clean: true,
    },
    devtool: isDev ? "inline-source-map" : undefined,
    devServer: isDev ? buildDevServer(config) : undefined,
  };
}
