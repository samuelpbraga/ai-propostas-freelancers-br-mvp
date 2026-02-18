import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Configuração para exportação estática (opcional)
  // output: 'export',
  // distDir: 'dist',
};

export default nextConfig;
