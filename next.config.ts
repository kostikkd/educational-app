import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    // Use the native Rust React Compiler inside Turbopack (avoids Babel Node.js process spawn crash)
    turbopackRustReactCompiler: true,
  },
};

export default nextConfig;
