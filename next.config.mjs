/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Real ADRI photography is bundled locally under /public/assets.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
