import { Badge } from "@/components/ui/badge-clean";
import { Card } from "@/components/ui/card-clean";
import { Painting, Start } from "@/components/marketing/artwork";
import { GuideLink } from "@/components/marketing/guide-link";
import { CONTACT_EMAIL, MAIL_CONTACT } from "@/lib/app";
import { buildMetadata } from "@/lib/metadata";
import guide from "@/components/marketing/guide.module.css";
import home from "@/components/marketing/homepage.module.css";
import s from "@/components/marketing/home.module.css";

const description = "TeraCode Review runs your code. Here is where it runs, what it can reach, what we keep and who can see it.";

export const metadata = buildMetadata({ title: "Security at TeraCode", description, path: "/security", brandSuffix: false });

const summary = [
  ["Where it runs", "A temporary machine"],
  ["Your AI key", "Never goes in it"],
  ["Your branch", "Changes only if you commit"],
  ["After the review", "The machine is removed"],
];

// Each answer was checked against the app's code on 31 December 2026 (teracode-app 620575d6d). Check again when reviews change.
const answers = [
  ["Where does my code run?", "In temporary virtual machines hosted by Vercel. We copy the pull request and the version before it there, install your packages, start your app and run commands. We remove the machines when the review ends. A saved copy of one expires within a day."],
  ["What can my code reach?", "Only a fixed list of public sites, such as package registries and GitHub. Some of those sites accept uploads. So the list limits where code can connect, but it can’t guarantee that nothing leaves."],
  ["What goes to my AI provider?", "Parts of your code, and what the commands printed. They go through your own provider key, so your agreement with that provider applies."],
  ["How is my AI key stored?", "Encrypted. It stays outside the machines that run your code. Our own service adds it to each request to your provider."],
  ["Can I give it a test account?", "Yes. We store test values encrypted and hand them over only while your code runs. Pull requests from forks never get them. Anyone who can push a branch could read them, so never save production secrets."],
  ["What do you keep?", "The result, the commands, what they printed, and screenshots or recordings when a review makes them. Recordings open only for people in your workspace who can read the repository on GitHub."],
];

const access = [
  ["Code: read and write", "Read the pull request and the version before it. Write only when someone commits a fix or merges from TeraCode."],
  ["Pull requests: read and write", "Read the description and comments, and post what the review found. Approve only if your admin turns that on."],
  ["Checks: read and write", "Show the result as a check on the pull request."],
  ["Actions, commit statuses and merge queues: read", "See how your own checks went."],
];

const missing = [
  ["No SOC 2 report", "We haven’t been audited yet."],
  ["No automatic clean-up of old results", "Stored results don’t expire by themselves. Write to us if you want yours removed."],
  ["No version you host yourself", "TeraCode runs only as our hosted service."],
];

export default function SecurityPage() {
  return (
    <>
      <section className={`${guide.page} ${guide.split}`}>
        <div className={guide.intro}>
          <Badge size="md">Security</Badge>
          <h1>We run your code. <span>Here’s how.</span></h1>
          <p>Before you connect a repository, you should know where your code runs, what it can reach and who can see the result.</p>
          <div className={guide.actions}>
            <GuideLink href="/privacy-policy" secondary>Read the privacy policy</GuideLink>
          </div>
        </div>
        <Painting art="green" priority>
          <Card className={guide.walkthrough}>
            <dl className={s.glance}>
              {summary.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
            </dl>
          </Card>
        </Painting>
      </section>
      <section className={home.section}>
        <div className={s.answers} data-rise-each>
          {answers.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
        </div>
      </section>
      <div className={home.band}>
        <section className={home.section}>
          <div className={s.head}>
            <h2>What we ask GitHub for, <span>and why.</span></h2>
            <p>You choose the repositories. You can remove TeraCode from any of them on GitHub at any time.</p>
          </div>
          <ul className={s.access} data-rise-each>
            {access.map(([name, why]) => <li key={name}><strong>{name}</strong><span>{why}</span></li>)}
          </ul>
        </section>
      </div>
      <section className={home.section}>
        <div className={s.head}>
          <h2>What we don’t have <span>yet.</span></h2>
        </div>
        <ul className={s.access} data-rise-each>
          {missing.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}
        </ul>
        <div className={s.report}>
          <h3>Found a security problem?</h3>
          <p>Write to {CONTACT_EMAIL}. Please don’t post it in public before we’ve had a chance to fix it.</p>
          <div className={guide.actions}><Start secondary href={MAIL_CONTACT}>Email us</Start></div>
        </div>
      </section>
    </>
  );
}
