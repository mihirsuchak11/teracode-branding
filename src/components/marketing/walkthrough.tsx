"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CircleCheck, GitPullRequest, ListChecks, RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button-clean";
import { Badge } from "@/components/ui/badge-clean";
import { Card, CardContent, CardFooter } from "@/components/ui/card-clean";
import s from "./guide.module.css";

const stages = [
  {
    name: "Plan", icon: GitPullRequest, title: "Retry a payment",
    text: "The pull request retries checkout after a timeout. What if the first charge already went through?",
    rows: [["Project", "payments-api"], ["Branch", "retry-payment"], ["Expected", "One charge"]],
  },
  {
    name: "Run", icon: ListChecks, title: "Test both branches",
    text: "TeraCode runs checkout on each branch and simulates a lost receipt after payment.",
    rows: [["Customer action", "Pay once"], ["Network", "Timeout"], ["App action", "Retry"]],
  },
  {
    name: "Compare", icon: Search, title: "A second charge",
    text: "The retry creates a second charge. The same test on the original branch charges the customer once.",
    rows: [["Main branch", "1 charge"], ["Pull request", "2 charges"], ["Repeat run", "2 charges"]],
  },
  {
    name: "Recheck", icon: CircleCheck, title: "Verify the fix",
    text: "The author reuses the payment ID and pushes a fix. TeraCode repeats the check on that commit.",
    rows: [["Original PR", "2 charges"], ["New commit", "1 charge"], ["Retry check", "Passed"]],
  },
];

export function Walkthrough() {
  const [index, setIndex] = useState(0);
  const stage = stages[index];
  const last = index === stages.length - 1;
  const Icon = stage.icon;
  return (
    <Card className={s.walkthrough} aria-label="Example review walkthrough" role="group">
      <div className={s.between}>
        <Badge icon={<Icon size={15} />} size="md">{stage.name}</Badge>
        <span>Step {index + 1} of {stages.length}</span>
      </div>
      <CardContent className={s.stage} aria-live="polite" aria-atomic="true">
        <div key={index} data-swap>
          <h2>{stage.title}</h2>
          <p>{stage.text}</p>
          <dl>
            {stage.rows.map(([key, value]) => (
              <div className={s.between} key={key}>
                <dt>{key}</dt>
                <dd><Badge size="md" tone={value === "2 charges" ? "danger" : value === "Passed" ? "success" : "neutral"}>{value}</Badge></dd>
              </div>
            ))}
          </dl>
        </div>
      </CardContent>
      <CardFooter className={s.between}>
        <Button size="lg" variant="secondary" disabled={!index} onClick={() => setIndex(index - 1)} icon={<ArrowLeft />}>
          Back
        </Button>
        <Button size="lg" onClick={() => setIndex(last ? 0 : index + 1)} iconRight={last ? <RotateCcw /> : <ArrowRight />}>
          {last ? "Start over" : "Next step"}
        </Button>
      </CardFooter>
    </Card>
  );
}
