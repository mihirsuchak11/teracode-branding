import { freeStart } from "@/content/pricing";

export const readOn = "30 December 2026";

export const rivals = ["TeraCode Review", "Greptile", "CodeRabbit", "Devin Review"] as const;

/** Every rival cell comes from the pages in `sources`. “Not stated” means they don't say. */
export const comparison: [string, ...string[]][] = [
  ["Runs your code", "Yes, in every review", "With TREX, for extra credits", "With Verify, a separate test", "Not stated"],
  ["Compares with the version before", "Yes", "Not stated", "Not stated", "Not stated"],
  ["Repeats a result before reporting it", "Yes, on a clean copy", "Not stated", "Not stated", "Not stated"],
  ["What you see", "Output from both versions, and recordings", "Logs, screenshots and video", "Screenshots and recordings", "Comments on the change"],
  ["Time for a review", "2 to 3 minutes for a small change, 10 to 20 for a large one, in our own tests", "5 to 7 minutes", "4.5 minutes from the command line", "3.6 minutes"],
  ["Price", "$20 a seat a month, plus your AI provider", "From $1 a credit. TREX uses 3", "From $1 a review. Verify is extra", "Free trial, then credits"],
];

/** What a whole review costs, in Greptile’s test of December 2026. Read on 1 January 2027. Our price a review exists only while billing is closed. */
export const reviewPrices = [
  { name: "Devin Review", usd: 0.56 },
  { name: "CodeRabbit", detail: "Command line, deep", usd: 1 },
  { name: "Greptile v6", detail: "Base", usd: 1 },
  { name: "Greptile v6", detail: "Plus", usd: 3 },
  { name: "Greptile v6", detail: "Apex", usd: 10 },
];

/** An hour of 2 vCPUs and 4 GB at full use, worked out from each price page. Read on 1 January 2027. */
export const sandboxPrices = [
  { name: "E2B", usd: 0.166, digits: 3 },
  { name: "Modal", usd: 0.238, digits: 3 },
  { name: "Vercel Sandbox", usd: 0.341, digits: 3 },
];
export const sandboxSources = [
  ["E2B", "https://e2b.dev/pricing"],
  ["Modal", "https://modal.com/pricing"],
  ["Vercel", "https://vercel.com/docs/sandbox/pricing"],
];

/** The Compare page adds the rows where others match or beat us. */
export const fullComparison: [string, ...string[]][] = [
  ...comparison.slice(0, 3),
  ["Says what it couldn’t check", "Yes", "Yes, with TREX", "Yes, with Verify", "Not stated"],
  comparison[3],
  comparison[4],
  ["Works with", "GitHub", "GitHub, GitLab, Bitbucket and more", "GitHub, GitLab, Azure DevOps and Bitbucket", "GitHub, GitLab, Azure DevOps and Bitbucket"],
  comparison[5],
  ["Free start", `${freeStart} You pay your AI provider`, "100 credits for two weeks", "$50 of credits a month for one developer", "14 days"],
];

export const choices = [
  {
    name: "Greptile",
    them: "You want one reviewer for GitHub, GitLab and Bitbucket, already used by many teams, with no price per seat.",
    us: "You want to see the version before your change run too, so you know the change caused the problem.",
  },
  {
    name: "CodeRabbit",
    them: "You want summaries, review and app testing from one company, on almost any code host.",
    us: "You want running the code to be part of every review, not a separate test you start and pay for.",
  },
  {
    name: "Devin Review",
    them: "You want an answer in a few minutes at a low price, or you already work with Devin.",
    us: "You want each problem to come with the output that proves it, before you ask anyone to fix it.",
  },
];

export const sources = [
  ["Greptile", "https://www.greptile.com"],
  ["Greptile TREX", "https://www.greptile.com/docs/trex/results.md"],
  ["CodeRabbit Verify", "https://docs.coderabbit.ai/verify"],
  ["CodeRabbit pricing", "https://www.coderabbit.ai/pricing"],
  ["Devin Review", "https://docs.devin.ai/work-with-devin/devin-review"],
];
export const moreSources = [
  ...sources,
  ["Greptile’s December test, for the others’ times", "https://www.greptile.com/benchmarks.md"],
  ["CodeRabbit platforms", "https://docs.coderabbit.ai/platforms/overview"],
];
