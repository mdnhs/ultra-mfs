import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // A self-contained server, which keeps the production Docker image small.
  output: "standalone",
}

export default nextConfig
