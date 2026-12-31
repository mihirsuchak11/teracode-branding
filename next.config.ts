import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // These pages describe products we don’t offer now. The redirects are temporary, so a rewritten page can return.
    const retired = ["/blog", "/careers", "/changelog", "/integrations"].flatMap(path => [path, `${path}/:slug`])
      .concat(["agents", "migrate", "oncall", "studio", "runtime", "evals", "signals"].map(name => `/products/${name}`));
    return [
      ...retired.map(source => ({ source, destination: "/", permanent: false })),
      { source: "/sandbox/:slug*", destination: "/products/sandbox", permanent: false },
      { source: "/sample-review", destination: "/products/review#sample-review", permanent: true },
      { source: "/products/review/sample-review", destination: "/products/review#sample-review", permanent: true },
      { source: "/getting-started", destination: "/products/review#getting-started", permanent: true },
      { source: "/products/review/getting-started", destination: "/products/review#getting-started", permanent: true },
      { source: "/products/checks", destination: "/products/review", permanent: true },
    ];
  },
};

export default nextConfig;
