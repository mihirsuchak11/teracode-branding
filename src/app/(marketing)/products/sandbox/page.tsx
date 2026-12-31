import { FileCode2 } from "lucide-react";
import { Painting, Start } from "@/components/marketing/artwork";
import { Questions } from "@/components/marketing/questions";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge-clean";
import { Card, CardHeader } from "@/components/ui/card-clean";
import { sandboxPath } from "@/content/marketing-products";
import { APP_SANDBOX, CONTACT_EMAIL, MAIL_SANDBOX } from "@/lib/app";
import { productJsonLd } from "@/lib/jsonLd";
import { buildMetadata } from "@/lib/metadata";
import guide from "@/components/marketing/guide.module.css";
import home from "@/components/marketing/homepage.module.css";
import s from "@/components/marketing/home.module.css";
import suite from "@/components/marketing/suite.module.css";

const description = "TeraCode Sandbox gives AI agents a Linux workspace to run code, fork files and compare results through a private REST API.";

export const metadata = buildMetadata({
  title: "TeraCode Sandbox · Linux workspaces for AI agents",
  description,
  path: sandboxPath,
  brandSuffix: false,
});

const endpoints = [
  ["GET /api/state", "List your workspaces and check which ones are running. See whether this host supports comparisons."],
  ["POST /api/action", "Create a sandbox, write a file or run a command. Read the exit code, standard output and errors before deciding what to try next."],
  ["GET /api/usage", "Check your daily action count and how many actions your workspace allows."],
];

const questions = [
  ["Do I need TeraCode Review?", "No. You can use Sandbox with your own agent, in any language that can make HTTP requests. You don’t need GitHub or a particular model provider."],
  ["Where does my code run?", "A Rust controller starts a Firecracker microVM for each sandbox. The Linux image includes Bash, Python and SQLite. Use trusted code and sample data in the pilot. Keep secrets and customer data out."],
  ["Can my code reach the internet?", "No. The guest has no network interface for external connections or public ports. Keep model calls and package downloads outside the sandbox."],
  ["What are the limits?", "Each command can run for up to 15 seconds. A sandbox runs for up to 15 minutes per boot and can stop earlier when idle. Each workspace has a 128 MiB data disk."],
  ["What happens when I stop a sandbox?", "Running processes end. Resume starts a fresh machine with the same files on the pilot host. Fork makes a separate copy of a stopped workspace. Save important results elsewhere and delete each workspace when you’re done."],
];

export default function SandboxPage() {
  return (
    <>
      <JsonLd data={productJsonLd({ slug: "sandbox", name: "TeraCode Sandbox", category: "Code execution", heroBody: description }, false)} />
      <section className={`${guide.page} ${guide.split}`}>
        <div className={guide.intro}>
          <Badge size="md">TeraCode Sandbox · Private pilot</Badge>
          <h1>Give your AI agent <span>a place to run code.</span></h1>
          <p>Start a Linux workspace. Let your agent try two versions of a script on the same files and see exactly where the results differ.</p>
          <div className={guide.actions}>
            <Start href={MAIL_SANDBOX}>Request access by email</Start>
            <Start secondary href={APP_SANDBOX}>Open Sandbox</Start>
          </div>
        </div>
        <Painting art="green" priority>
          <Card className={guide.walkthrough}>
            <CardHeader icon={<FileCode2 />} title="Example · orders.csv" titleAs="p" />
            <dl className={s.glance}>
              <div><dt>Input</dt><dd>100 orders</dd></div>
              <div><dt>original.py</dt><dd>99 imported</dd></div>
              <div><dt>fix.py</dt><dd>100 imported</dd></div>
              <div><dt>Exit codes</dt><dd>Both 0</dd></div>
            </dl>
          </Card>
        </Painting>
      </section>

      <section id="workflow" className={home.section}>
        <div className={s.start}>
          <div>
            <h2>Both scripts finished. <span>Only one imported every order.</span></h2>
            <p className={s.price}>In this example a blank line makes the original script skip the last order. Your agent has a fix to test.</p>
          </div>
          <ol>
            <li><h3>Save the starting files</h3><p>Write the sample CSV and both Python scripts to a sandbox. Stop it to keep the files in place.</p></li>
            <li><h3>Compare two runs</h3><p>With two free slots, the compare action runs each script on its own temporary copy. Each script prints the number of orders it imported.</p></li>
            <li><h3>Check the output</h3><p>Both scripts exit successfully, but only the fix prints 100. The original workspace stays unchanged, ready for the next test.</p></li>
          </ol>
        </div>
      </section>

      <div className={home.band}>
        <section id="api" className={home.section}>
          <div className={s.head}>
            <h2>Connect your agent <span>through the REST API.</span></h2>
            <p>Call the private controller from your backend. Include your workspace key as a bearer token and send <code>X-TeraCode: 1</code> on each request. Keep the key out of the browser and guest.</p>
          </div>
          <ul className={s.access}>
            {endpoints.map(([path, purpose]) => <li key={path}><strong><code>{path}</code></strong><span>{purpose}</span></li>)}
          </ul>
        </section>
      </div>

      <section id="faq" className={`${home.section} ${suite.faq}`}>
        <h2>What to expect <span>in the pilot.</span></h2>
        <Questions items={questions} path={sandboxPath} />
        <div className={s.report}>
          <h3>What would you like your agent to try?</h3>
          <p>Email {CONTACT_EMAIL} with a short description of your use case to request an invitation.</p>
          <div className={guide.actions}><Start href={MAIL_SANDBOX}>Request access by email</Start></div>
        </div>
      </section>
    </>
  );
}
