import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-d6da5f8b739d43b9a79e7602b9a14133.r2.dev",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source:
          "/articles/your-business-has-the-information-why-are-your-employees-still-entering-it",
        destination:
          "/articles/how-ai-turns-documents-emails-and-customer-requests-into-business-actions",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
