import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/collections/giancarlo",
        destination: "/collections/tiberiu",
        permanent: true,
      },
      {
        source: "/collections/miriam",
        destination: "/collections/tiberiu",
        permanent: true,
      },
      {
        source: "/collections/valkyrja-palestra",
        destination: "/collections/tiberiu",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
