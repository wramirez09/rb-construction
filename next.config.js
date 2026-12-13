/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages has no Next.js image optimizer. Images in /public are
  // served as-is, already sized for the layout.
  images: { unoptimized: true },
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
