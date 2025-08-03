import type { NextConfig } from 'next'
 
const nextConfig: NextConfig = {
  sassOptions: {
    implementation: 'sass-embedded',
  },
  images: {
    domains: ['wordpress-xp9ve.wasmer.app'], // 👈 this is needed for WordPress local image URLs
  },
}
 
export default nextConfig;