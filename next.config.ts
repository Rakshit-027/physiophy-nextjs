/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'zlmsmdibvnnhxthvdhhf.supabase.co' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'via.placeholder.com' },
      { protocol: 'https', hostname: 'ui-avatars.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev' }
    ],
    formats: ['image/webp', 'image/avif'],
    dangerouslyAllowLocalIP: true,
  },
  // Enable compression for better performance
  compress: true,

  // Headers for better SEO and security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },

  // Redirects for SEO
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/physiophy',
        destination: '/',
        permanent: true,
      },
      {
        source: '/her-health',
        destination: '/herr-health',
        permanent: true,
      },
      {
        source: '/her-health/:slug*',
        destination: '/herr-health/:slug*',
        permanent: true,
      },
    ]
  },
};

module.exports = nextConfig;
