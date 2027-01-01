import { Homepage } from "@/components/marketing/homepage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "TeraCode · Software, minus the waiting",
  description: "TeraCode makes tools that take the waiting out of making software. Review runs your pull request and shows what broke. Sandbox gives your AI agent a small Linux computer.",
});

export default Homepage;
