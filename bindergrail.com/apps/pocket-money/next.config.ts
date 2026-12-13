import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Dev logs print server action arguments, which here include passwords.
  logging: { serverFunctions: false },
};

export default nextConfig;
