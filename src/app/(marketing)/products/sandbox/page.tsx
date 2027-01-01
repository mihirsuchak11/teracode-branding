import { Painting } from "@/components/marketing/artwork";
import { SandboxAccess, SandboxApi, SandboxFaq, SandboxPricing } from "@/components/marketing/sandbox";
import { SandboxRun } from "@/components/marketing/sandbox-run";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge-clean";
import { sandboxPath } from "@/content/marketing-products";
import { productJsonLd } from "@/lib/jsonLd";
import { buildMetadata } from "@/lib/metadata";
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

export default function SandboxPage() {
  return (
    <>
      <JsonLd data={productJsonLd({ slug: "sandbox", name: "TeraCode Sandbox", category: "Code execution", heroBody: description }, false)} />
      <div className={suite.suite}>
        <section className={suite.hero}>
          <div className={`${suite.intro} ${s.intro}`}>
            <Badge size="md">TeraCode Sandbox · Private pilot</Badge>
            <h1>Give your AI agent <span>a place to run code.</span></h1>
            <p>Start a Linux workspace. Let your agent try two versions of a script on the same files and see exactly where the results differ.</p>
            <SandboxAccess />
            <p className={s.terms}>Bash, Python and SQLite included. No external network access.</p>
          </div>
          <div className={s.art}><Painting art="green" priority><SandboxRun /></Painting></div>
        </section>
      </div>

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

      <SandboxApi />
      <SandboxPricing />
      <SandboxFaq path={sandboxPath} />
    </>
  );
}
