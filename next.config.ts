import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  // The pricing section was removed. Old /pricing links go to the services section.
  async redirects() {
    return [{ source: "/pricing", destination: "/services", permanent: false }];
  },
};
export default nextConfig;
