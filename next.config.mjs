/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site — deployable to any static host (GitHub Pages, Netlify, S3…).
  output: "export",
  trailingSlash: true,
  images: {
    // No server-side image optimizer in a static export.
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
