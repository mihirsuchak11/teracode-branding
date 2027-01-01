import { ChevronRight, CircleX } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge-clean";
import { Card } from "@/components/ui/card-clean";
import s from "./home.module.css";

const steps = [
  ["It reads what you asked for.", "Your pull request says what should happen. Review turns that into things it can try."],
  ["It runs both versions.", "The same steps, before your change and with it."],
  ["It runs your change again.", "On a clean copy. A result that doesn’t repeat doesn’t count."],
  ["A second AI checks the proof.", "It sees the commands and the output, not what the first AI expected. If they disagree, a person decides."],
];

/** The order and the words are those of the app's own comment; the pull request is made up. */
export function ReviewComment() {
  return (
    <div className={s.onGitHub}>
      <div>
        <h2>If it breaks, <span>we run it again.</span></h2>
        <dl className={s.notes} data-rise-each>
          {steps.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
        </dl>
        <p>What couldn’t be checked is listed, and never counts as a pass.</p>
      </div>
      <Card className={s.comment} role="group" aria-label="Example of a TeraCode comment on GitHub">
        <div className={s.from}>
          <span><Image src="/brand/teracode-mark.png" width={24} height={24} alt="" unoptimized /><strong>TeraCode</strong></span>
          <Badge size="md">Example</Badge>
        </div>
        <pre className={s.diff} aria-label="Changed code in src/checkout/retry.ts"><code>
          <span className={s.file}>src/checkout/retry.ts</span>
          <span data-gone>{"-  if (paid(order)) return;"}</span>
          <span>{"   await charge(order);"}</span>
        </code></pre>
        <h3><CircleX aria-hidden />Must fix: A retry charges the customer twice</h3>
        <p>A customer who loses the receipt and tries again pays two times for one order.</p>
        <dl className={s.values}>
          <div><dt>Before this PR</dt><dd>1 charge</dd></div>
          <div data-bad><dt>With this PR</dt><dd>2 charges</dd></div>
        </dl>
        <p><strong>Why (from reading the code):</strong> The retry no longer looks for the first payment.</p>
        <p><strong>Fix (not tried):</strong> Check for a payment before charging again.</p>
        <p className={s.again}>We ran the same command again on a fresh copy and got the same result.</p>
        <details>
          <summary><ChevronRight aria-hidden />The command we ran</summary>
          <pre><code>node checks/retry.mjs --lose-receipt</code></pre>
        </details>
      </Card>
    </div>
  );
}
