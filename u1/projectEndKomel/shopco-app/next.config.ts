// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   experimental: {
//     agentFeedback: true,
//   },
//   cacheComponents: true,
//   partialPrefetching: true,
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },

// };

// export default nextConfig;

// !! ---------------------------------
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.dummyjson.com",
      },
    ],
  },
};

export default nextConfig;
// *-------------------------------------- موبایل
// ! فال شدن پلاگین :PWA:
// /** @type {import('next').NextConfig} */
// const withPWA = require('next-pwa')({
//   dest: 'public', // محل ذخیره فایل‌های service worker
//   register: true, // ثبت خودکار service worker
//   skipWaiting: true, // فعال‌سازی فوری service worker جدید
//   disable: process.env.NODE_ENV === 'development', // غیرفعال در محیط توسعه
// });

// const nextConfig = {
//   // ... سایر تنظیمات شما (مثل images)
// };

// module.exports = withPWA(nextConfig);

