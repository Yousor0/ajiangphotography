/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // There is no home page: the site opens on Latest Works.
  // Temporary (307) so browsers don't cache it forever if a home page returns.
  async redirects() {
    return [{ source: "/", destination: "/latestworks", permanent: false }];
  },
};

export default nextConfig;
