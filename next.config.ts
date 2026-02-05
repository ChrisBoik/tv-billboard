import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // For advanced setups, you can use environment variables to conditionally enable static export only for mobile builds.
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
