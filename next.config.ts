import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [380, 540, 760, 1080, 1280, 1600],
    imageSizes: [120, 240, 384, 540],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.residencial-masnou.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "residencial-masnou.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/comprar", destination: "/es/properties?status=sale", permanent: false },
      { source: "/alquilar", destination: "/es/rentals", permanent: false },
      { source: "/vender-casa", destination: "/es/sell", permanent: false },
      { source: "/servicios", destination: "/es/services", permanent: false },
      { source: "/nosotros", destination: "/es/about", permanent: false },
      { source: "/contacto", destination: "/es/contact", permanent: false },
      { source: "/en/buy", destination: "/en/properties?status=sale", permanent: false },
      { source: "/en/rent", destination: "/en/rentals", permanent: false },
      { source: "/en/sell-house", destination: "/en/sell", permanent: false },
      { source: "/en/about-us", destination: "/en/about", permanent: false },
      { source: "/ca/llogar", destination: "/ca/rentals", permanent: false },
      { source: "/ca/nosaltres", destination: "/ca/about", permanent: false },
      { source: "/ca/serveis-immobiliaris", destination: "/ca/services", permanent: false },
      { source: "/ca/contacte", destination: "/ca/contact", permanent: false },
      { source: "/fr/location", destination: "/fr/rentals", permanent: false },
      { source: "/fr/nous", destination: "/fr/about", permanent: false },
      { source: "/fr/services-immobiliers", destination: "/fr/services", permanent: false },
    ];
  },
};

export default nextConfig;
