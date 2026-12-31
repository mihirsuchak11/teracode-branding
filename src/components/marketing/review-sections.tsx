import { Badge } from "@/components/ui/badge-clean";
import { Card, CardContent, CardFooter } from "@/components/ui/card-clean";
import { pricingQuestions } from "./pricing";
import { reviewPath } from "@/content/marketing-products";
import { Questions } from "./questions";
import {
  ListChecks, GitMerge, Users, Wallet, Check, Globe, Terminal,
  Database, LockKeyhole, Smartphone, Clock,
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

const checks = [
  [Globe, "Web apps", "Does the cart keep its items after you sign in?", "Add an item as a guest, sign in and check the cart again."],
  [LockKeyhole, "Permissions", "Can a viewer still edit a shared file?", "Try saving the same change as a viewer and an editor."],
  [Database, "APIs", "Does an update actually save the new address?", "Send the update, then fetch the customer in a separate request."],
  [Smartphone, "Mobile layouts", "Can someone reach checkout on a small screen?", "Open the cart at phone width and tap the checkout button."],
  [Terminal, "Command-line tools", "Does an invalid file make the command fail?", "Pass in a broken file and check the error message and exit code."],
  [Clock, "Background jobs", "Will a retry send a second welcome email?", "Run the same job twice and count messages in the test inbox."],
] as const;

const questions = [
  ["How is this different from reading a diff?", "TeraCode uses the diff to decide what to try. It then runs the code and compares the result with the original branch. You can see the steps and the output behind each finding."],
  ["Do I need to write tests first?", "No. TeraCode can use existing tests and create checks from the pull request. A linked ticket and custom rules are optional."],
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
      <section id="workflow" className={s.section}>
        <Heading label="How it works" title="One workspace for" second="your team’s reviews." />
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

export function ExampleChecks() {
  return (
    <section id="checks" className={s.section}>
      <Heading label="Example checks" title="What would you test" second="before you merge?" />
      <div className={s.checks}>
        {checks.map(([Icon, area, question, action]) => (
          <Card as="article" key={area}>
            <Badge size="md" icon={<Icon size={14} />}>{area}</Badge>
            <CardContent><h3>{question}</h3><p>{action}</p></CardContent>
          </Card>
        ))}
      </div>
    </section>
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
