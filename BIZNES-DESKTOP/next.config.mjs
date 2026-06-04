// GitHub Pages uchun statik eksport faqat PAGES_BUILD=true bo'lganda yoqiladi.
// Lokal `npm run dev` va oddiy `next build` bunga ta'sir qilmaydi.
const isPages = process.env.PAGES_BUILD === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  ...(isPages
    ? {
        output: "export",
        basePath: "/OnePass",
        assetPrefix: "/OnePass/",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
