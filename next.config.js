/** @type {import('next').NextConfig} */
module.exports = {
  // Built on a phone (Homedroid): one worker and no type check during the build keep it within
  // the phone's memory. Check types on a computer with `npx tsc --noEmit`.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  experimental: { cpus: 1, workerThreads: false },
};
