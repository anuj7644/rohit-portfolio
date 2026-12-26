import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  trailingSlash: true,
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
