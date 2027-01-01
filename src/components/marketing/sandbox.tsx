import { APP_SANDBOX, CONTACT_EMAIL, MAIL_SANDBOX } from "@/lib/app";
import { sandboxPrices, sandboxSources } from "@/content/proof";
import { Painting, Start } from "./artwork";
import { PriceBars } from "./price-bars";
import guide from "./guide.module.css";
import home from "./homepage.module.css";
import s from "./home.module.css";
import suite from "./suite.module.css";
import v from "./vision.module.css";

const endpoints = [
  ["GET /api/state", "See your sandboxes, and which ones are running."],
  ["POST /api/action", "Create a sandbox, write a file or run a command. You get the exit code and the output back."],
  ["GET /api/usage", "See how many actions you used today, and your limit."],
];

const limits = [
  ["Time", "Up to 15 seconds for one command, and up to 15 minutes each time a sandbox starts. It can stop earlier when idle."],
  ["Disk", "128 MiB."],
  ["Internet", "None. Keep model calls and package downloads outside."],
  ["Your data", "Trusted code and sample data only. Keep secrets and customer data out."],
  ["The machine", "Each sandbox is its own Firecracker microVM. Stop it and the files stay. Start it again and they’re on a fresh machine."],
];

export function SandboxAccess() {
  return (
    <div className={guide.actions}>
      <Start href={MAIL_SANDBOX}>Request access</Start>
      <Start secondary href={APP_SANDBOX}>Open Sandbox</Start>
    </div>
  );
}

export function SandboxApi() {
  return (
    <div className={home.band}>
      <section id="api" className={home.section}>
        <div className={s.head}>
          <h2>Your agent talks to it <span>over REST.</span></h2>
          <p>Call it from your backend, in any language. Send your workspace key as a bearer token and <code>X-TeraCode: 1</code> on each request. Keep the key out of the browser.</p>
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
        <h2>Free during the pilot.</h2>
        <p>After it, we’re aiming well below what an hour costs elsewhere. We’ll tell you the price before we charge anyone.</p>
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

export function SandboxLimits() {
  return (
    <div className={home.band}>
      <section id="limits" className={home.section}>
        <div className={s.head}><h2>What the pilot allows.</h2></div>
        <dl className={s.access}>
          {limits.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
        </dl>
      </section>
    </div>
  );
}

export function SandboxContact() {
  return (
    <section id="contact" className={`${home.section} ${suite.contact}`}>
      <div className={v.scene}>
        <Painting art="grass">
          <div className={v.shipped} data-long>
            <h2>What does your agent need to run?</h2>
            <p>Email {CONTACT_EMAIL} with a few words about it, and ask for an invitation.</p>
            <div className={suite.actions}><Start href={MAIL_SANDBOX}>Request access</Start></div>
          </div>
        </Painting>
      </div>
    </section>
  );
}
