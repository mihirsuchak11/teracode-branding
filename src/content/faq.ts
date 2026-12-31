import { aiUsage, billingMessage, teamDescription } from "@/content/pricing";
import type { FaqItem } from "@/lib/types";

export const faq: FaqItem[] = [
  {
    question: "What does TeraCodeAI do?",
    answer:
      "It helps teams ship fast and secure. TeraCodeAI is a platform to build and ship AI agents — Studio to author them, Runtime to execute them on your own keys, Evals to score them on what humans kept — and the applications we run on it for you. Review reads every pull request today; the other six are coming soon.",
  },
  {
    question: "How do I start?",
    answer:
      "Choose Start with Review to sign in to the app. Create a workspace if you’re new, then connect your GitHub repository.",
  },
  {
    question: "What is BYOK, and what does it mean for my bill?",
    answer:
      `Bring your own AI key. ${aiUsage}`,
  },
  {
    question: "How is TeraCodeAI priced?",
    answer:
      `${teamDescription} ${billingMessage}`,
  },
  {
    question: "Which forges and models do you support?",
    answer:
      "GitHub via the App, and GitLab via a project access token and webhook. Models are Anthropic direct or whatever OpenRouter fronts with your key. We do not list Bitbucket or Azure DevOps as coming soon.",
  },
  {
    question: "Can I try a hosted model without bringing a key?",
    answer:
      "No. Reviews call the provider whose key you add. The dashboard can show a labeled fixture of what a comment looks like; that is not a live review and not hosted inference.",
  },
  {
    question: "Does TeraCodeAI merge or deploy for me?",
    answer:
      "No. Each agent posts a status check and you require the names you care about in branch protection. Migrate opens pull requests your team merges; Oncall posts to the incident channel. Nothing auto-merges, nothing auto-deploys.",
  },
];
