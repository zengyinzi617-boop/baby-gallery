/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost', 'ldzfqhazkosopflkhpdx.supabase.co'],
  },
  transpilePackages: ['@supabase/ssr'],
}

module.exports = nextConfig
