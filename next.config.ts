import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // The free resources are given through a form, so keep the files themselves out of search results.
  async headers() {
    return [
      {
        source: '/downloads/free/:file*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/services/klaviyo-setup',
        destination: '/services/klaviyo-account-setup',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
