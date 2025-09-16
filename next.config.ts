import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/people-ops',  destination: '/people',     permanent: true },
      { source: '/waste-costs', destination: '/operations', permanent: true },
      { source: '/growth',      destination: '/marketing',  permanent: true }
    ];
  }
};
export default nextConfig;