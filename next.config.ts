import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * The @stellar/stellar-sdk uses some Node.js built-in modules.
   * We configure webpack to handle these gracefully in the browser bundle.
   */
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
        stream: false,
        http: false,
        https: false,
        zlib: false,
        os: false,
        path: false,
        buffer: false,
      };
    }
    return config;
  },
};

export default nextConfig;
