/** @type {import('next').NextConfig} */
const nextConfig = {
  // Shoes that were renamed: links already shared still open the right page.
  async redirects() {
    return [
      {
        source: "/products/burgundy-toe-loop-sandal",
        destination: "/products/brown-toe-loop-sandal",
        permanent: true,
      },
      {
        source: "/products/magenta-turn-lock-slide",
        destination: "/products/burgundy-turn-lock-slide",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
