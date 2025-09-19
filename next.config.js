/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["cdn.dummyjson.com"], // ✅ whitelist domain
  },
}

module.exports = nextConfig
