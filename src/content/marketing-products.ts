export const reviewPath = "/products/review";
export const sandboxPath = "/products/sandbox";

/** The road a change takes, in order. A stop without a `href` isn’t here yet. */
export const stops = [
  { verb: "Plan", name: "Board", state: "Coming soon" },
  { verb: "Build", name: "Builder", state: "Coming soon" },
  { verb: "Try", name: "Sandbox", state: "Private pilot", href: sandboxPath },
  { verb: "Check", name: "Review", state: "Here today", href: reviewPath },
  { verb: "Ship", name: "Cloud", state: "Coming soon" },
] as const;

export const upcomingProducts = ["Board", "Builder", "Cloud"] as const;

export const products = {
  Board: { art: "blossoms", description: "Agree what to build, and see where every change stands." },
  Builder: { art: "grass", description: "Turn the plan into working software." },
  Cloud: { art: "mist", description: "Run what you ship." },
} satisfies Record<(typeof upcomingProducts)[number], { art: string; description: string }>;
