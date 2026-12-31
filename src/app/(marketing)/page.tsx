import { Homepage } from "@/components/marketing/homepage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "TeraCode · A sandbox for AI agents",
  description: "Give your AI agent a Linux sandbox to run scripts, fork workspaces and compare results through a private REST API. Request access to the pilot.",
});

export default Homepage;
