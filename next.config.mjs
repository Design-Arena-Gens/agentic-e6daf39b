/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["https://agentic-e6daf39b.vercel.app"]
    }
  }
};

export default nextConfig;
