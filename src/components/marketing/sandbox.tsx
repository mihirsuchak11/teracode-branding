import { APP_SANDBOX, CONTACT_EMAIL, MAIL_SANDBOX } from "@/lib/app";
import { sandboxPrices, sandboxSources } from "@/content/proof";
import { Start } from "./artwork";
import { PriceBars } from "./price-bars";
import { Questions } from "./questions";
import guide from "./guide.module.css";
import home from "./homepage.module.css";
import s from "./home.module.css";
import suite from "./suite.module.css";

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
  ["What does it cost?", "Nothing during the pilot. We’ll tell you the price before we charge anyone, and you can stop before it starts."],
  ["What happens when I stop a sandbox?", "Running processes end. Resume starts a fresh machine with the same files on the pilot host. Fork makes a separate copy of a stopped workspace. Save important results elsewhere and delete each workspace when you’re done."],
];

export function SandboxAccess() {
  return (
    <div className={guide.actions}>
      <Start href={MAIL_SANDBOX}>Request access by email</Start>
      <Start secondary href={APP_SANDBOX}>Open Sandbox</Start>
    </div>
  );
}

export function SandboxApi() {
  return (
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
  );
}

export function SandboxPricing() {
  return (
    <section id="pricing" className={home.section}>
      <div className={s.head}>
        <h2>Free in the pilot. <span>Low after it.</span></h2>
        <p>You pay nothing while Sandbox is in its private pilot. We’ll set the price before it opens to everyone, and we’re aiming well below what an hour costs elsewhere.</p>
      </div>
      <PriceBars title="A sandbox with 2 vCPUs and 4 GB" unit="One hour, in use"
        ours={{ name: "TeraCode Sandbox", detail: "During the private pilot", usd: 0 }} others={sandboxPrices} />
      <p className={s.note}>
        Worked out from each company’s public prices, read on 1 January 2027, with the processor busy for the whole hour. Vercel charges less while it waits. The pilot has tighter limits, listed below. Sources:{" "}
        {sandboxSources.map(([name, url], i) => <span key={url}>{i > 0 && ", "}<a href={url}>{name}</a></span>)}.
      </p>
    </section>
  );
}

export function SandboxFaq({ path }: { path: string }) {
  return (
    <section id="faq" className={`${home.section} ${suite.faq}`}>
      <h2>What to expect <span>in the pilot.</span></h2>
      <Questions items={questions} path={path} />
      <div id="contact" className={s.report}>
        <h3>What would you like your agent to try?</h3>
        <p>Email {CONTACT_EMAIL} with a short description of your use case to request an invitation.</p>
        <div className={guide.actions}><Start href={MAIL_SANDBOX}>Request access by email</Start></div>
      </div>
    </section>
  );
}
