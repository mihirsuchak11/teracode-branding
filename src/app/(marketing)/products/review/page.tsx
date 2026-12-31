import { Badge } from "@/components/ui/badge-clean";
import { Painting, ExportIllustration } from "@/components/marketing/artwork";
import { SampleReview } from "@/components/marketing/sample-review";
import { GettingStarted } from "@/components/marketing/getting-started";
import { ExampleChecks, ReviewFaq, ReviewWorkspace } from "@/components/marketing/review-sections";
import { TeamPricing } from "@/components/marketing/pricing";
import { Walkthrough } from "@/components/marketing/walkthrough";
import { GuideLink } from "@/components/marketing/guide-link";
import { JsonLd } from "@/components/seo/JsonLd";
import { productJsonLd } from "@/lib/jsonLd";
import { buildMetadata } from "@/lib/metadata";
import s from "@/components/marketing/guide.module.css";

const description = "TeraCode runs your GitHub pull request next to the version before it, repeats the result and shows you what broke.";

export const metadata = buildMetadata({
  title: "TeraCode Review · Proof on every pull request",
  description,
  path: "/products/review",
  brandSuffix: false,
});

const evidence = [
  ["What ran", "TeraCode exported the same 100 orders on the original branch and the pull request. Both downloads finished successfully."],
  ["What changed", "The original file contains all 100 orders. The pull request exports only 99, even on a second run."],
  ["Who needs to act", "The author can fix the missing row and push a new commit. The reviewer can then check that the new export includes order #100."],
];

export default function ReviewPage() {
  return (
    <>
      <JsonLd data={productJsonLd({ slug: "review", name: "TeraCode Review", category: "Code review", heroBody: description }, true)} />
      <section className={`${s.page} ${s.split}`}>
        <div className={s.intro}>
          <Badge size="md">TeraCode Review</Badge>
          <h1>Proof on every <span>pull request.</span></h1>
          <p>{description}</p>
          <div className={s.actions}>
            <GuideLink href="#sample-review">Explore a sample review</GuideLink>
            <GuideLink href="#getting-started" secondary>Getting started</GuideLink>
          </div>
        </div>
        <Painting art="peonies" priority>
          <Walkthrough />
        </Painting>
      </section>
      <section id="sample-review" className={s.page}>
        <div className={s.center}>
          <Badge size="md">Interactive sample</Badge>
          <h2>One checkout. <span>Two charges.</span></h2>
          <p>Replay a fictional checkout, then switch to the fix to see why the second charge disappears.</p>
        </div>
        <div className={s.frame}>
          <Painting art="field">
            <SampleReview />
          </Painting>
        </div>
      </section>

      <section id="results" className={`${s.page} ${s.evidence}`}>
        <Painting art="blue"><ExportIllustration /></Painting>
        <div>
          <Badge size="md">Example finding</Badge>
          <h2>The export finished. <span>One order went missing.</span></h2>
          <dl>
            {evidence.map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <ExampleChecks />
      <ReviewWorkspace />
      <GettingStarted />
      <TeamPricing />
      <ReviewFaq />
    </>
  );
}
