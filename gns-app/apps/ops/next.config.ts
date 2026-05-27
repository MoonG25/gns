import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@gns/tokens', '@gns/ui', '@gns/types', '@gns/api-client', '@gns/msw'],
};

export default nextConfig;
