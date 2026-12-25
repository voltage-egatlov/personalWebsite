import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The 7ejsinventory page re-renders on the server to refresh its stats,
  // so the deployed function needs the markdown files too.
  outputFileTracingIncludes: {
    "/projects/[[]slug[]]": ["./data/projects/**/*"],
  },
};

export default nextConfig;
