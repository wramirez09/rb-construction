/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages has no Next.js image optimizer. The custom loader points
  // next/image at pre-sized WebP copies of the photos (see src/lib/imageLoader.ts).
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    // Match the WebP widths the loader has, so each srcset entry is a real file.
    deviceSizes: [640, 1080, 1600, 2400],
    imageSizes: [384],
  },
  // Pages from the old site template that may still be indexed or linked.
  // The template's blog and sign-in pages are gone on purpose and return 404.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/pricing", destination: "/", permanent: true },
      { source: "/contact", destination: "/estimate", permanent: true },
    ];
  },
};

module.exports = nextConfig;
