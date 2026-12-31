"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown, GitPullRequest, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card } from "@/components/ui/card-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import s from "./guide.module.css";

const revisions = [
  { value: "original", label: "Pull request" },
  { value: "fixed", label: "After fix" },
];

function Checkout({ fixed }: { fixed: boolean }) {
  const [step, setStep] = useState(2);
  const events = [
    ["Customer taps Pay", "Payment 001 succeeds on both branches. The customer waits for a receipt.", "Simulate timeout"],
    ["Response times out", "The app never gets a receipt. Payment 001 still went through.", "Retry payment"],
    [
      "App retries payment",
      fixed ? "The retry reuses ID 001. The provider returns the original receipt." : "The retry uses ID 002. The provider treats it as a new payment.",
      "Replay checkout",
    ],
  ];
  const [event, explanation, action] = events[step];
  const complete = step === events.length - 1;
  const duplicate = complete && !fixed;
  return (
    <div className={s.replay}>
      <div aria-live="polite" aria-atomic="true">
        <div key={step} data-swap>
          <div className={s.between}>
            <h3>{event}</h3>
            <span>{step + 1} / {events.length}</span>
          </div>
          <p>{explanation}</p>
          <dl className={s.results}>
            <div><dt>Main branch</dt><dd>1 charge</dd></div>
            <div data-result={complete ? duplicate ? "fail" : "pass" : undefined}>
              <dt>{fixed ? "After fix" : "Pull request"}</dt>
              <dd>{duplicate ? "2 charges" : "1 charge"}</dd>
            </div>
          </dl>
        </div>
      </div>
      <Button size="lg" onClick={() => setStep(complete ? 0 : step + 1)}
        iconRight={complete ? <RotateCcw /> : <ArrowRight />}>{action}</Button>
    </div>
  );
}

export function SampleReview() {
  const [revision, setRevision] = useState("original");
  const fixed = revision === "fixed";
  return (
    <Card className={s.sample}>
      <div className={s.toolbar}>
        <div><GitPullRequest size={18} aria-hidden /> payments-api <span>#1024</span></div>
        <SegmentedControl aria-label="Revision" variant="tray" size="lg"
          options={revisions} value={revision} onChange={setRevision} />
      </div>
      <div className={s.report}>
        <div className={s.finding}>
          <div aria-live="polite">
            <div key={revision} data-swap>
              <Badge size="md" dot tone={fixed ? "success" : "danger"}>{fixed ? "Retry check passed" : "Must fix"}</Badge>
              <h3>{fixed ? "The retry keeps the original charge." : "A retry charges the customer twice."}</h3>
              <p>{fixed
                ? "The author pushed a fix. TeraCode repeated the timeout test on the new commit and found one charge on each branch."
                : "The customer taps Pay once. When the receipt gets lost, the app retries with a new payment ID. Only this pull request creates a second charge."}</p>
            </div>
          </div>
          <details>
            <summary>{fixed ? "What changed" : "Suggested fix"} <ChevronDown size={16} aria-hidden /></summary>
            <p>Save the payment ID before the first attempt. Reuse it on every retry of that checkout so the provider can recognize the same payment.</p>
          </details>
        </div>
        <Checkout key={revision} fixed={fixed} />
      </div>
    </Card>
  );
}
