import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
  // Old admin URLs. The pages that lived here were outside the auth middleware.
  async redirects() {
    return [
      { source: "/login", destination: "/admin/login", permanent: false },
      { source: "/dashboard", destination: "/admin/dashboard", permanent: false },
      { source: "/dashboard/new", destination: "/admin/dashboard/blogs/new", permanent: false },
      { source: "/dashboard/edit/:id", destination: "/admin/dashboard/blogs/edit/:id", permanent: false },
    ];
  },
};

export default nextConfig;
