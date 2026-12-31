import type { NextConfig } from 'next'

const isProduction = process.env.NODE_ENV === 'production'

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  output: 'export',
  images: { unoptimized: true },
  ...(isProduction ? { basePath: '/portfolio', assetPrefix: '/portfolio/' } : {}),
}

export default config
