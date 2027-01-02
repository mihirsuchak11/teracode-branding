import { billingMessage, teamDescription } from "@/content/pricing";
export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalDoc {
  title: string;
  updatedLabel: string;
  updated: string;
  sections: LegalSection[];
}

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  updatedLabel: "Last updated:",
  updated: "Jan 2, 2027",
  sections: [
    {
      heading: "Overview",
      body: [
        "This Privacy Policy explains how TeraCode collects, uses, and protects information when you use the TeraCode service — a bring-your-own-key multi-agent pull request review product (GitHub App and dashboard). By using the Service, you agree to the practices described here.",
      ],
    },
    {
      heading: "Information We Collect",
      body: [
        "Account information. When you sign in with GitHub we receive the identity GitHub shares for that OAuth flow — typically your GitHub user id, login, and email. We use that to create a session and to know which installations and repositories you may see.",
        "Repository content. To review a pull request, we receive its events from GitHub and copy the code of the pull request, and of the branch it will merge into, into temporary sandboxes. There we install the project’s packages, start the app, and run its tests and other commands, so that we can compare the two versions. We also receive the diff, the title, author and commits, the comments, and the results of GitHub checks.",
        "Credentials you supply. Model provider API keys (such as Anthropic, OpenAI, Google or OpenRouter) are stored encrypted at rest and used only to call that provider from the host process. The key does not enter the sandbox. If you save test values or a test account for a project, we store them encrypted and give them to the sandbox while your code runs. Do not save production secrets there.",
        "Review artifacts. We store review runs, agent findings, comments posted, check outcomes, and what became of each finding (resolved, deleted, or left open) so the dashboard can show a journal and a keep-rate. We also store what the commands printed, and screenshots and recordings of the browser steps when a review makes them.",
        "Usage information. We record that a review ran, which agents ran, token counts or cost the provider reported, and similar operational events. We collect ordinary device information such as browser type and IP address on the dashboard. Once Google Analytics is enabled in the app at app.teracode.ai, it will record the pages you view. The page details it receives are sanitized: each page's route pattern in place of its address, with no query string, repository name, pull request title or id, and no user id or email address. Like other analytics tools, it also receives technical details of the visit, such as browser type and IP address.",
      ],
    },
    {
      heading: "How We Use Information",
      body: [
        "We use this information to run the reviewers you configured, post findings and status checks on the pull request, show the dashboard, manage workspace billing, respond to support requests, send account notifications you asked for, and monitor for security and abuse. We do not build a knowledge graph of third-party business data sources, and we do not use your repositories to train a public model.",
      ],
    },
    {
      heading: "Data Sharing",
      body: [
        "We do not sell your data. Once enabled, Google Analytics, operated by Google LLC, will receive the app usage data described under Information We Collect. Prompts and code excerpts needed for a review are sent to the model provider whose key you supplied, and are subject to that provider's terms. We may share information with infrastructure providers who host the dashboard, database, and sandboxes, under confidentiality obligations, or when required by law. GitHub receives the comments and checks the Service posts because that is the product.",
      ],
    },
    {
      heading: "Sandboxes and keys",
      body: [
        "A review starts one or more temporary virtual machines, hosted by Vercel. Your repository’s code runs there, including the code in the pull request. A sandbox that runs your code can reach only a fixed list of public sites, such as package registries and GitHub. Some of those sites accept uploads, so the list limits where code can connect but cannot guarantee that no code leaves the sandbox. Your model provider key stays outside the sandbox: our own service adds it to each request to the model. We remove the sandboxes when the review ends, and any saved copy of one expires within a day. If your app cannot be started, the review says what it could not check.",
      ],
    },
    {
      heading: "Data Security",
      body: [
        "We use industry-standard safeguards, including encryption in transit and at rest for stored keys and tokens. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
      ],
    },
    {
      heading: "Data Retention",
      body: [
        "We retain account, project, and review history for as long as the organization uses the Service. Disconnecting a repository is intended to stop new reviews; billing history is kept so an invoice can still be explained. If you cancel, write to contact@teracode.ai to have your data deleted. We delete it within 30 days of your request, except where the law requires us to keep it.",
      ],
    },
    {
      heading: "Your Rights",
      body: [
        "Depending on your location, you may have the right to access, correct, export, or delete your personal information. To exercise these rights, contact us using the information below.",
      ],
    },
    {
      heading: "Cookies",
      body: [
        "We use cookies and similar technologies to keep you logged in to the dashboard, remember the active organization, and understand how the Service is used. You can control cookies through your browser settings.",
        "We are adding Google Analytics to the TeraCode app at app.teracode.ai. Once enabled, it loads only in the production app. Where your location is in the European Union, the European Economic Area, the United Kingdom or Switzerland, or cannot be determined, it loads only after you allow it, either with Allow on a consent banner or by turning Usage analytics on in Settings, Preferences. We remember your choice for 12 months. Where your location is known to be elsewhere, we count your visit when you arrive, unless you have turned Usage analytics off. You can turn Usage analytics on or off in Settings, Preferences at any time, and turning it off removes its _ga cookies. Advertising storage is always off.",
      ],
    },
    {
      heading: "Children's Privacy",
      body: [
        "TeraCode is not directed to individuals under the age of 16. We do not knowingly collect personal information from children.",
      ],
    },
    {
      heading: "International Transfers",
      body: [
        "Your information may be transferred to and processed in countries other than your own. We take steps to ensure appropriate safeguards are in place for such transfers.",
      ],
    },
    {
      heading: "Changes to This Policy",
      body: [
        "We may update this Privacy Policy from time to time. Continued use of the Service after changes take effect constitutes acceptance of the revised policy.",
      ],
    },
    {
      heading: "Contact",
      body: ["Questions about this Privacy Policy can be sent to contact@teracode.ai."],
    },
  ],
};

export const termsOfService: LegalDoc = {
  title: "Terms and Conditions",
  updatedLabel: "Last updated:",
  updated: "Dec 31, 2026",
  sections: [
    {
      heading: "Acceptance of Terms",
      body: [
        "By accessing or using TeraCode (“the Service”), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Service.",
      ],
    },
    {
      heading: "Description of Service",
      body: [
        "TeraCode is a bring-your-own-key multi-agent pull request review service. A GitHub App receives pull requests. When a pull request is reviewed, the Service copies its code into a temporary sandbox, installs and starts your project there, and runs its tests and other commands. It then posts what it found and a status check on the pull request. Inference is performed by the model provider whose API key you supply. Features and availability may change; we will not describe a different product on this site than the one the dashboard runs.",
      ],
    },
    {
      heading: "Accounts",
      body: [
        "You sign in with GitHub. You are responsible for the GitHub account you use, for the installations you authorize, and for all activity under your organization on the Service. Notify us immediately of any unauthorized use.",
      ],
    },
    {
      heading: "Acceptable Use",
      body: [
        "You agree not to: use the Service for unlawful purposes; attempt to reverse engineer, decompile, or gain unauthorized access to the Service; connect a repository or supply a key you do not have the right to use; interfere with the normal operation of the Service.",
      ],
    },
    {
      heading: "Code, clones, keys, and sandboxes",
      body: [
        "You retain ownership of your code and of any data you connect. By installing the GitHub App, connecting a repository, or supplying an API key, you grant us permission to access, clone, and process that material solely to provide the Service — including copying a pull request into a sandbox, installing its packages and running its code there, sending prompts and excerpts to your chosen model provider, and posting comments and checks on the pull request.",
        "You are responsible for ensuring you hold the rights to connect any repository, and for complying with the terms of GitHub and the model provider whose key you supply. Repository code, including the code in a pull request, is executed in the sandbox. Do not connect a repository whose code must not be run. Your provider key is not placed in the sandbox.",
      ],
    },
    {
      heading: "Subscription and Billing",
      body: [
        `${teamDescription} ${billingMessage} Model usage is billed to you by your own provider under your agreement with them. We may change pricing with reasonable advance notice.`,
      ],
    },
    {
      heading: "Reviews are advisory",
      body: [
        "Findings, comments, and check runs are advisory. A passing check is not a warranty that the change is safe, complete, or compliant. You remain responsible for reviewing, testing, and deciding what merges.",
      ],
    },
    {
      heading: "Termination",
      body: [
        "We may suspend or terminate your access if you violate these Terms. You may disconnect repositories and cancel a paid subscription at any time. If you cancel, write to contact@teracode.ai to have your data deleted. We delete it within 30 days of your request, except where the law requires us to keep it.",
      ],
    },
    {
      heading: "Disclaimers",
      body: [
        "The Service is provided “as is” without warranties of any kind. We do not guarantee that the Service will be uninterrupted or error free, or that any review, finding, or check produced by an agent will be accurate or complete.",
      ],
    },
    {
      heading: "Limitation of Liability",
      body: [
        "To the maximum extent permitted by law, TeraCode shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Service.",
      ],
    },
    {
      heading: "Changes to Terms",
      body: [
        "We may update these Terms from time to time. Continued use of the Service after changes take effect constitutes acceptance of the revised Terms.",
      ],
    },
  ],
};
