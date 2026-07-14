/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? "/jahoush-builders" : "",
  },
  images: {
    unoptimized: true,
  },
  ...(isGitHubPages
    ? {
        assetPrefix: "/jahoush-builders",
        basePath: "/jahoush-builders",
      }
    : {}),
};

export default nextConfig;
