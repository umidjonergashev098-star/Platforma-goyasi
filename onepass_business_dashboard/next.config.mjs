/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // ESLint sozlanmagani uchun build paytida tekshiruvni o'tkazib yuboramiz
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
