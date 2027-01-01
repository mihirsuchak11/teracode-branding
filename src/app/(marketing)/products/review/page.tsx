import { Badge } from "@/components/ui/badge-clean";
import { Painting, Start } from "@/components/marketing/artwork";
import { CompareTable } from "@/components/marketing/compare-table";
import { GettingStarted } from "@/components/marketing/getting-started";
import { GuideLink } from "@/components/marketing/guide-link";
import { HeroRun } from "@/components/marketing/hero-run";
import { PriceBars } from "@/components/marketing/price-bars";
import { TeamPricing } from "@/components/marketing/pricing";
import { ReviewComment } from "@/components/marketing/review-comment";
import { ReviewFaq, ReviewWorkspace } from "@/components/marketing/review-sections";
import { ReviewSteps } from "@/components/marketing/review-steps";
import { SampleReview } from "@/components/marketing/sample-review";
import { JsonLd } from "@/components/seo/JsonLd";
import { billingOpen, freeStart } from "@/content/pricing";
import { comparison, moreSources, reviewPrices } from "@/content/proof";
import { productJsonLd } from "@/lib/jsonLd";
import { buildMetadata } from "@/lib/metadata";
import guide from "@/components/marketing/guide.module.css";
import home from "@/components/marketing/homepage.module.css";
import s from "@/components/marketing/home.module.css";
import suite from "@/components/marketing/suite.module.css";

const description = "TeraCode Review runs your GitHub pull request next to the version before it, and shows you exactly what your change broke.";

export const metadata = buildMetadata({
  title: "TeraCode Review · Proof, before you merge",
  description,
  path: "/products/review",
  brandSuffix: false,
});

const facts = [
  ["2", "versions, side by side", "The code before your change and the code with it, so you know what your change did."],
  ["2×", "for every result", "What we report on your change came out the same twice, each time on a clean copy."],
  ["1", "second opinion", "Another AI reads the proof before it counts. If it disagrees, a person decides."],
  ["0", "guesses that block you", "Unless your admin asks for more, only a proven problem fails the check. The rest is a question or listed as not checked."],
];

export default function ReviewPage() {
  return (
    <>
      <JsonLd data={productJsonLd({ slug: "review", name: "TeraCode Review", category: "Code review", heroBody: description }, true)} />
      <div className={suite.suite}>
        <section className={suite.hero}>
          <div className={`${suite.intro} ${s.intro}`}>
            <Badge size="md">TeraCode Review</Badge>
            <h1>Proof, <span>before you merge.</span></h1>
            <p>{description}</p>
            <div className={suite.actions}>
              <Start>Try Review</Start>
              <GuideLink href="#sample-review" secondary>Play a sample</GuideLink>
            </div>
            <p className={s.terms}>{freeStart} You bring your own AI key.</p>
          </div>
          <div className={s.art}><Painting art="peonies" priority><HeroRun /></Painting></div>
        </section>
      </div>

      <section className={home.section}>
        <div className={s.head}>
          <h2>Most reviewers give you an opinion. <span>TeraCode gives you a result.</span></h2>
        </div>
        <dl className={s.facts} data-rise-each>
          {facts.map(([figure, name, text]) => (
            <div key={name}><dt>{figure}</dt><dd><strong>{name}</strong>{text}</dd></div>
          ))}
        </dl>
      </section>

      <div className={home.band}>
        <section className={home.section}><ReviewComment /></section>
      </div>

      <section id="workflow" className={home.section}>
        <div className={s.head}>
          <h2>How a finding <span>earns its place.</span></h2>
          <p>Follow one pull request that retries a payment. It’s a made-up example, reviewed the way every pull request is.</p>
        </div>
        <ReviewSteps />
      </section>

      <div className={home.band}>
        <section id="compare" className={home.section}>
          <div className={s.head}>
            <h2>What a review costs. <span>And what you get for it.</span></h2>
            {!billingOpen && <p>TeraCode charges nothing today. You pay your AI provider for what the review uses. The others’ prices include the AI.</p>}
          </div>
          {!billingOpen && (
            <PriceBars title="What the reviewer charges" unit="One whole review"
              ours={{ name: "TeraCode Review", detail: "Today. Your AI provider bills you too", usd: 0 }} others={reviewPrices} />
          )}
          <div className={s.table}><CompareTable rows={comparison} from={moreSources} brief /></div>
          {!billingOpen && <p className={s.note}>The prices in the chart come from Greptile’s own test of 168 public pull requests in December 2026. We did not take part in it.</p>}
          <div className={s.more}><GuideLink href="/compare" secondary>See the full comparison</GuideLink></div>
        </section>
      </div>

      <section id="sample-review" className={guide.page}>
        <div className={guide.center}>
          <Badge size="md">Interactive sample</Badge>
          <h2>One checkout. <span>Two charges.</span></h2>
          <p>Replay a fictional checkout, then switch to the fix to see why the second charge disappears.</p>
        </div>
        <div className={guide.frame}><Painting art="field"><SampleReview /></Painting></div>
      </section>

      <ReviewWorkspace />
      <GettingStarted />
      <TeamPricing />
      <ReviewFaq />
    </>
  );
}
