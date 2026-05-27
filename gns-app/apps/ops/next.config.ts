import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  transpilePackages: [
    '@gns/tokens',
    '@gns/ui',
    '@gns/types',
    '@gns/api-client',
    '@gns/msw',
  ],
};

export default nextConfig;
