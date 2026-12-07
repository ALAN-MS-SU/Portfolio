/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/u/183554060",
      },
      {
        protocol: "https",
        hostname: "skillicons.dev",
        pathname: "/icons/**",
      },
    ],
  },
};

export default nextConfig;
