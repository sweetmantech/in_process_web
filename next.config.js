const { withSentryConfig } = require("@sentry/nextjs/config");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: [
    "@walletconnect/ethereum-provider",
    "thread-stream",
    "pino",
    "@ardrive/turbo-sdk",
    "isomorphic-dompurify",
  ],
  images: {
    loader: "custom",
    loaderFile: "./lib/media/imageLoader.ts",
  },
  turbopack: {
    resolveAlias: {
      buffer: { browser: "buffer/" },
      crypto: { browser: "./lib/crypto/browserCrypto.js" },
      stream: { browser: "stream-browserify" },
      process: { browser: "process/browser" },
      async_hooks: { browser: "./lib/wayfinder/async-hooks-stub.js" },
    },
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        buffer: require.resolve("buffer/"),
        crypto: require.resolve("./lib/crypto/browserCrypto.js"),
        stream: require.resolve("stream-browserify"),
        process: require.resolve("process/browser"),
        async_hooks: false,
      };
    }
    return config;
  },
};

module.exports = withSentryConfig(nextConfig, {
  org: "voice-first-llc",
  project: "in-process",
  silent: !process.env.CI,
  widenClientFileUpload: true,
  authToken: process.env.SENTRY_AUTH_TOKEN,
});
