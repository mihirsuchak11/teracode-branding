import { Painting } from "@/components/marketing/artwork";
import { SandboxAccess, SandboxApi, SandboxContact, SandboxLimits, SandboxPricing } from "@/components/marketing/sandbox";
import { SandboxRun } from "@/components/marketing/sandbox-run";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge-clean";
import { sandboxPath } from "@/content/marketing-products";
import { productJsonLd } from "@/lib/jsonLd";
import { buildMetadata } from "@/lib/metadata";
import home from "@/components/marketing/homepage.module.css";
import s from "@/components/marketing/home.module.css";
import suite from "@/components/marketing/suite.module.css";

const description = "It runs code and keeps its files. Copy it, and your agent can try two fixes on the same data and see which one works.";

export const metadata = buildMetadata({
  title: "TeraCode Sandbox · A small Linux computer for your AI agent",
  description: `A small Linux computer for your AI agent. ${description}`,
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
            <h1>A small Linux computer <span>for your AI agent.</span></h1>
            <p>{description}</p>
            <SandboxAccess />
            <p className={s.terms}>Bash, Python and SQLite included. No internet access.</p>
          </div>
          <div className={s.art}><Painting art="green" priority><SandboxRun /></Painting></div>
        </section>
      </div>

      <section id="workflow" className={home.section}>
        <div className={s.head}>
          <h2>A script can finish <span>and still be wrong.</span></h2>
          <p>In this example a blank line makes original.py skip the last order. Both scripts exit without an error, and only fix.py prints 100. Each ran on its own copy, so your files are unchanged.</p>
        </div>
      </section>

      <SandboxApi />
      <SandboxPricing />
      <SandboxLimits />
      <SandboxContact />
    </>
  );
}
