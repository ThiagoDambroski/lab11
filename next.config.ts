import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: false,
    async rewrites() {
        return [
            {
                source: "/api/deisishop/:path*",
                destination: "https://deisishop.pw.deisi.ulusofona.pt/:path*"
            }
        ];
    }
};

export default nextConfig;
