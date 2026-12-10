import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

/** Ported from the nobs-cms frontend. The API now lives on the same origin, so no API origin is added. */
function buildContentSecurityPolicy(): string {
  const isDev = process.env.NODE_ENV !== 'production'
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    "frame-src 'self' https://challenges.cloudflare.com",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https:`,
    "style-src 'self' 'unsafe-inline'",
    'img-src \'self\' data: blob: https:',
    "font-src 'self' data: https:",
    "media-src 'self' blob: https:",
    `connect-src 'self' https:${isDev ? ' ws: wss:' : ''}`,
  ].join('; ')
}

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

export function createNextConfig(workspaceRoot: string) {
  const nextConfig: NextConfig = {
    transpilePackages: ['@payload-cms/shared'],
    trailingSlash: false,
    async headers() {
      return [
        { source: '/:path*', headers: securityHeaders },
        // The site gets the source CSP; Payload's admin and API are left to Payload.
        {
          source: '/:path((?!admin|api|_next).*)',
          headers: [{ key: 'Content-Security-Policy', value: buildContentSecurityPolicy() }],
        },
      ]
    },
    compiler: {
      styledComponents: true,
    },
    images: {
      localPatterns: [
        {
          pathname: '/api/media/file/**',
        },
      ],
      remotePatterns: [
        new URL('https://interact.com.au/wp-content/**'),
        {
          protocol: 'https',
          hostname: 'intowork.com.au',
          pathname: '/wp-content/**',
        },
      ],
    },
    webpack: (webpackConfig) => {
      webpackConfig.resolve.extensionAlias = {
        '.cjs': ['.cts', '.cjs'],
        '.js': ['.ts', '.tsx', '.js', '.jsx'],
        '.mjs': ['.mts', '.mjs'],
      }

      return webpackConfig
    },
    turbopack: {
      root: workspaceRoot,
    },
  }

  return withPayload(nextConfig, { devBundleServerPackages: false })
}
