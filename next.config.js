/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages has no Next.js image optimizer. Images in /public are
  // served as-is, already sized for the layout.
  images: { unoptimized: true },
};

module.exports = nextConfig;
