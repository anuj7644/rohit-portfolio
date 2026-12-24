import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  agentRules: false,
  experimental: {
    useTypeScriptCli: false,
    agentUpgrade: false,
  },
  turbopack: {
    root: process.cwd(),
  },
}

export default nextConfig
