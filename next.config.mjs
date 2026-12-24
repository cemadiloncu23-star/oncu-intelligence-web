/** @type {import('next').NextConfig} */
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Yayında içeriği olmayan eski sayfalar
  async redirects() {
    return ['/blog/:yol*', '/vaka/:yol*', '/kaynaklar'].map((source) => ({ source, destination: '/', permanent: false }))
  },
  async headers() {
    const uzun = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
    return [
      { source: '/fonts/:dosya*', headers: uzun },
      { source: '/uydu/:dosya*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }] },
    ]
  },
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
}

export default nextConfig
