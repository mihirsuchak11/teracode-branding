import { Badge } from "@/components/ui/badge-clean";
import { Painting, Start } from "@/components/marketing/artwork";
import { CompareTable } from "@/components/marketing/compare-table";
import { GuideLink } from "@/components/marketing/guide-link";
import { HeroRun } from "@/components/marketing/hero-run";
import { PriceBars } from "@/components/marketing/price-bars";
import { TeamPricing } from "@/components/marketing/pricing";
import { ReviewComment } from "@/components/marketing/review-comment";
import { ReviewFaq, ReviewStart, ReviewTeam } from "@/components/marketing/review-sections";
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

const description = "Review runs your GitHub pull request next to the version before it. You see what your change broke, and the output that proves it.";

export const metadata = buildMetadata({
  title: "TeraCode Review · A code review that runs your code",
  description,
  path: "/products/review",
  brandSuffix: false,
});

export default function ReviewPage() {
  return (
    <>
      <JsonLd data={productJsonLd({ slug: "review", name: "TeraCode Review", category: "Code review", heroBody: description }, true)} />
      <div className={suite.suite}>
        <section className={suite.hero}>
          <div className={`${suite.intro} ${s.intro}`}>
            <Badge size="md">TeraCode Review</Badge>
            <h1>A code review <span>that runs your code.</span></h1>
            <p>{description}</p>
            <div className={suite.actions}>
              <Start>Try Review</Start>
              <GuideLink href="#sample-review" secondary>Play a sample</GuideLink>
            </div>
            <p className={s.terms}>{freeStart} You bring your own AI key and pay that provider directly.</p>
          </div>
          <div className={s.art}><Painting art="peonies" priority><HeroRun /></Painting></div>
        </section>
      </div>

      <section id="workflow" className={home.section}><ReviewComment /></section>

      <div className={home.band}>
        <section id="sample-review" className={guide.page}>
          <div className={guide.center}>
            <h2>One checkout, <span>two charges.</span></h2>
            <p>Replay a made-up checkout. Then switch to the fix and watch the second charge go away.</p>
          </div>
          <div className={guide.frame}><Painting art="field"><SampleReview /></Painting></div>
        </section>
      </div>

      <section id="compare" className={home.section}>
        <div className={s.head}>
          <h2>How it compares.</h2>
          {!billingOpen && <p>TeraCode charges nothing today. Your AI provider bills you for what a review uses. The others’ prices include the AI.</p>}
        </div>
        {!billingOpen && (
          <PriceBars title="What the reviewer charges" unit="One whole review"
            ours={{ name: "TeraCode Review", detail: "Today. Your AI provider bills you too", usd: 0 }} others={reviewPrices} />
        )}
        <div className={s.table}><CompareTable rows={comparison} from={moreSources} brief /></div>
        {!billingOpen && <p className={s.note}>The prices in the chart come from Greptile’s own test of 168 public pull requests in December 2026. We did not take part in it.</p>}
        <div className={s.more}><GuideLink href="/compare" secondary>See the full comparison</GuideLink></div>
      </section>

      <TeamPricing />
      <ReviewTeam />
      <ReviewStart />
      <ReviewFaq />
    </>
  );
}
