import { Badge } from "@/components/ui/badge-clean";
import { Start } from "@/components/marketing/artwork";
import { CompareTable } from "@/components/marketing/compare-table";
import { GuideLink } from "@/components/marketing/guide-link";
import { choices, fullComparison, moreSources } from "@/content/proof";
import { reviewPath } from "@/content/marketing-products";
import { buildMetadata } from "@/lib/metadata";
import guide from "@/components/marketing/guide.module.css";
import home from "@/components/marketing/homepage.module.css";
import s from "@/components/marketing/home.module.css";

const description = "See what TeraCode Review, Greptile, CodeRabbit and Devin Review each do, what they cost and when another one is the better choice.";

export const metadata = buildMetadata({
  title: "TeraCode compared with Greptile, CodeRabbit and Devin Review",
  description,
  path: "/compare",
  brandSuffix: false,
});

export default function ComparePage() {
  return (
    <>
      <section className={guide.page}>
        <div className={s.top}>
          <Badge size="md">Compare</Badge>
          <h1>Pick the reviewer <span>that fits your team.</span></h1>
          <p>TeraCode isn’t the fastest, and it works with GitHub only. Choose it when you want proof that your change caused the problem.</p>
        </div>
      </section>
      <section className={home.section} style={{ paddingTop: 0 }}>
        <CompareTable rows={fullComparison} from={moreSources} />
      </section>
      <div className={home.band}>
        <section className={home.section}>
          <div className={s.head}><h2>When to choose <span>which one.</span></h2></div>
          <div className={s.choices} data-rise-each>
            {choices.map(({ name, them, us }) => (
              <article key={name}>
                <h3>{name}</h3>
                <div><h4>Choose {name} if</h4><p>{them}</p></div>
                <div><h4>Choose TeraCode if</h4><p>{us}</p></div>
              </article>
            ))}
          </div>
        </section>
      </div>
      <section className={home.section}>
        <div className={s.head}>
          <h2>Not sure? <span>Look at a finding.</span></h2>
          <p>Play through a sample review and see the output from both versions. You don’t need to sign in.</p>
          <div className={guide.actions}>
            <GuideLink href={`${reviewPath}#sample-review`}>Try the sample</GuideLink>
            <Start secondary>Try Review</Start>
          </div>
        </div>
      </section>
    </>
  );
}
