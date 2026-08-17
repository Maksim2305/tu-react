import { BuildConfig } from "./types/config";

import { Configuration as DevServerConfiguration } from "webpack-dev-server";

export function buildDevServer({ port }: BuildConfig): DevServerConfiguration {
  return {
    port,
    open: false,
    historyApiFallback: true,
  };
}
