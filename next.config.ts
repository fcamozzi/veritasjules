
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i0.wp.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'c7.alamy.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'mcdn.wallpapersafari.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;

    
