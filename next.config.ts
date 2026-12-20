export default {
  images: {
    remotePatterns: [
      { protocol: "https" as const, hostname: "cdn.sanity.io" },
      { protocol: "https" as const, hostname: "images.unsplash.com" },
    ],
  },
};
