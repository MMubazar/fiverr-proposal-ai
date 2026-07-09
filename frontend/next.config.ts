import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Pin the workspace root so an unrelated lockfile higher up the tree
  // (e.g. in the home directory) doesn't confuse file tracing.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
