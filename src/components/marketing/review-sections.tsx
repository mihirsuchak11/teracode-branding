import { Badge } from "@/components/ui/badge-clean";
import { Card, CardContent, CardFooter } from "@/components/ui/card-clean";
import { pricingQuestions } from "./pricing";
import { reviewPath } from "@/content/marketing-products";
import { Questions } from "./questions";
import {
  ListChecks, GitMerge, Users, Wallet, Check,
} from "lucide-react";
import { Start } from "./artwork";
import { ProductTour } from "./interactive";
import s from "./homepage.module.css";

const controls = [
  [ListChecks, "Review rules", "Add checks your team expects on every change."],
  [Users, "Team access", "Choose who can change settings and act on a review."],
  [Wallet, "Spending limits", "Set a budget for the models that run your reviews."],
  [GitMerge, "Merge rules", "Decide which kinds of issues must be fixed before merging."],
] as const;

const tools = [
  ["GitHub", "Choose a repository and turn on automatic reviews for new pull requests.", ["See which commit was tested", "Read findings on the diff", "Follow fixes across commits"]],
  ["TeraCode", "See the tests, inspect the evidence and decide what to do next.", ["Compare before and after", "Replay recorded steps", "See what still needs a check"]],
  ["Slack", "Get updates where your team already talks about releases.", ["Connect a channel", "Get personal alerts", "Open the full review"]],
] as const;

const questions = [
  ["How is this different from reading a diff?", "TeraCode uses the diff to decide what to try. It then runs the code and compares the result with the original branch. You can see the steps and the output behind each finding."],
  ["Do I need to write tests first?", "No. TeraCode can use existing tests and create checks from the pull request. A linked ticket and custom rules are optional."],
  ["How long does a review take?", "In our own tests, two to three minutes for small pull requests and about 10 to 20 minutes for large ones. TeraCode sets up your app and runs it, so it takes longer than a tool that only reads."],
  ["Will it block my team from merging?", "Unless you change it, its GitHub check fails only for a serious problem it proved. Your admin can make that stricter, or let nothing fail it. GitHub stops a merge only if your branch rules require the check."],
  ["What if a test can’t run?", "A missing test account or a failed setup can leave a check unfinished. TeraCode shows what’s missing and how to retry. A required check that couldn’t run never counts as a pass."],
  ["Can TeraCode review more than web apps?", "Yes. It can also check APIs, command-line tools, libraries and background jobs. For a nonvisual check, you’ll see the measured result or command output."],
  ["What happens when I push a new commit?", "The previous review stays in the history. A new review checks the updated code, including whether earlier problems still happen."],
  ["Does TeraCode change my code?", "Running a review leaves your branch alone. TeraCode can suggest a fix. You decide what to change, then run another review to check the new commit."],
  ...pricingQuestions.map(({ question, answer }) => [question, answer]),
];

function Heading({ label, title, second }: { label: string; title: string; second: string }) {
  return (
    <div className={s.heading}>
      <Badge size="md">{label}</Badge>
      <h2>{title}<br /><span>{second}</span></h2>
    </div>
  );
}

export function ReviewWorkspace() {
  return (
    <>
      <section id="app" className={s.section}>
        <Heading label="In the app" title="One workspace for" second="your team’s reviews." />
        <ProductTour />
      </section>

      <section id="controls" className={s.band}>
        <div className={s.section}>
          <Heading label="Review settings" title="Your team decides" second="what can ship." />
          <div className={s.controls}>
            {controls.map(([Icon, title, text]) => (
              <Card as="article" key={title}>
                <Icon size={22} />
                <CardContent><h3>{title}</h3><p>{text}</p></CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="integrations" className={s.section}>
        <Heading label="Integrations" title="Follow each change" second="from GitHub to Slack." />
        <div className={s.integrations}>
          {tools.map(([name, text, features]) => (
            <Card as="article" key={name}>
              <CardContent><h3>{name}</h3><p>{text}</p></CardContent>
              <ul>{features.map(feature => <li key={feature}><Check size={18} />{feature}</li>)}</ul>
              <CardFooter><Start secondary={name !== "TeraCode"}>Get started</Start></CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}

export function ReviewFaq() {
  return (
    <section id="faq" className={s.section}>
      <Heading label="FAQ" title="Questions about" second="TeraCode Review." />
      <Questions items={questions} path={reviewPath} />
    </section>
  );
}
