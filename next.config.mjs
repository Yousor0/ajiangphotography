/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // There is no home page: the site opens on Latest Works.
  // Temporary (307) so browsers don't cache it forever if a home page returns.
  async redirects() {
    return [
      { source: "/", destination: "/latestworks", permanent: false },
      { source: "/graduation", destination: "/graduations", permanent: true },
      {
        source: "/graduation/:path*",
        destination: "/graduations/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
