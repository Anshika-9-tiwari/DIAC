/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  eslint: {
    ignoreDuringBuilds: true, // build fail hone se bachega agar lint errors ho
  },
};

module.exports = nextConfig;
