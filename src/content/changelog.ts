import { billingMessage, teamDescription } from "@/content/pricing";
import type { ChangelogEntry } from "@/lib/types";

export interface ChangelogRelease extends Omit<ChangelogEntry, "items"> {
  version: string;
  image?: { src: string; alt: string; width: number; height: number };
  items: { label?: "NEW" | "IMPROVED" | "FIXED"; text: string }[];
}

export const changelogHero = {
  title: "Changelog",
  status: { label: "GitHub App + dashboard", uptime: "BYOK" },
};

export const releases: ChangelogRelease[] = [
  {
    version: "Now",
    date: "2026",
    title: "TeraCodeAI — Review is live; six more products on the way",
    items: [
      {
        label: "NEW",
        text: "Several review agents on every pull request. Findings merge into one thread. Each agent posts its own status check.",
      },
      {
        label: "NEW",
        text: "Bring your own Anthropic or OpenRouter key. The key is encrypted at rest and does not enter the sandbox that clones the pull request.",
      },
      {
        label: "NEW",
        text: `${teamDescription} ${billingMessage}`,
      },
      {
        text: "The lineup: Migrate, Oncall, Studio, Runtime, Evals and Signals are coming soon on the same dashboard with the same keys.",
      },
      {
        text: "Sign in to the app to start with Review. Contact: contact@teracode.ai.",
      },
    ],
  },
];
