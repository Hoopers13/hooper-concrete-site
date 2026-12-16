/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      {
        // Dumpster rental is the sister company's service, not ours. The URL is
        // indexed, so hand it (and its link equity) to hooper-services.com
        // rather than letting it 404.
        source: "/dumpster-rental",
        destination: "https://hooper-services.com/services",
        statusCode: 301,
      },
    ]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
