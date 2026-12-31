import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge-clean";
import { Card } from "@/components/ui/card-clean";
import { Painting, Start } from "./artwork";
import { PrExample } from "./pr-example";
import s from "./guide.module.css";

const requirements = [
  "Access to a GitHub repository",
  "A new or saved AI provider key",
  "An open pull request to test",
];

export function GettingStarted() {
  return (
    <section id="getting-started" className={s.page}>
      <div className={s.setup}>
        <div className={s.intro}>
          <Badge size="md">Getting started</Badge>
          <h2>Run your first <span>review.</span></h2>
          <p>Start with a small GitHub pull request where you know what should happen. A ticket and custom review rules are optional.</p>
        </div>
        <aside>
          <Painting art="daisies">
            <Card className={s.checklist}>
              <h3>What you’ll need</h3>
              <ul>
                {requirements.map((item) => <li key={item}><Check aria-hidden size={17} />{item}</li>)}
              </ul>
              <Start>Open TeraCode</Start>
            </Card>
          </Painting>
        </aside>
        <ol className={s.steps}>
          <li>
            <h3>Connect your repository</h3>
            <p>Sign in to TeraCode and choose “Connect GitHub”. Give TeraCode access to the repository on GitHub, then select it under “Choose repos”.</p>
          </li>
          <li>
            <h3>Connect your AI provider</h3>
            <p>Choose “Use an API key” or select a saved key. Your AI provider bills you directly for usage. A workspace admin can update the key in Settings under Model keys.</p>
          </li>
          <li>
            <h3>Describe the change and start a review</h3>
            <p>In the GitHub pull request, explain what should happen and include an edge case. Then choose the pull request on TeraCode’s Home screen to start the review.</p>
            <PrExample />
          </li>
          <li>
            <h3>Check the evidence</h3>
            <p>Match the result to the latest commit. Compare what happened on the original branch and the pull request. If a check was blocked, resolve the setup issue and run it again.</p>
          </li>
          <li>
            <h3>Recheck a fix</h3>
            <p>If a finding needs a code change, push the fix and look for a fresh result on that commit. Confirm the same check now passes before you merge.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
