import type { Metadata } from "next";
import { Homepage } from "@/components/marketing/homepage";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "TeraCode · Proof, before you merge",
    description: "TeraCode Review runs your GitHub pull request next to the version before it and shows exactly what your change broke.",
  }),
  keywords: ["TeraCode", "AI code review", "GitHub pull request review", "pull request testing"],
};

export default Homepage;
