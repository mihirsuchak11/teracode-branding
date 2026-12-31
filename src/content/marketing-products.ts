export const reviewPath = "/products/review";
export const sandboxPath = "/products/sandbox";

export const productNames = ["Design", "Build", "Review", "Watch"] as const;
export const upcomingProducts = ["Design", "Build", "Watch"] as const;
export type ProductName = (typeof productNames)[number];

export const products = {
  Design: {
    art: "blossoms",
    description: "Explore screens and flows before anyone writes code.",
  },
  Build: {
    art: "grass",
    description: "Turn an agreed design into working code.",
  },
  Review: {
    art: "peonies",
    description: "Test a pull request before merging it. Check that a saved item stays on the list after the shopper signs in again.",
  },
  Watch: {
    art: "mist",
    description: "See when people start having trouble after a release.",
  },
} satisfies Record<ProductName, { art: string; description: string }>;
