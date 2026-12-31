import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Heart, MousePointer2, FileCode2, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge-clean";
import { Card } from "@/components/ui/card-clean";
import { comparison, sources } from "@/content/proof";
import { productNames, products, reviewPath, sandboxPath, upcomingProducts } from "@/content/marketing-products";
import { aiUsage, billingMessage, freeStart, teamRate } from "@/content/pricing";
import { MAIL_CONTACT } from "@/lib/app";
import { Painting, Start, productIcons } from "./artwork";
import { Questions } from "./questions";
import { CompareTable } from "./compare-table";
import { GuideLink } from "./guide-link";
import { HeroRun } from "./hero-run";
import { ReviewComment } from "./review-comment";
import { ReviewSteps } from "./review-steps";
import home from "./homepage.module.css";
import guide from "./guide.module.css";
import s from "./suite.module.css";
import p from "./home.module.css";

export function ProductMap() {
  return (
    <Painting art="field" priority>
      <nav className={s.map} aria-label="Explore the four products">
        <svg viewBox="0 0 500 400" className={s.lines} aria-hidden>
          <path d="M92 60 V155 Q92 200 137 200 H363 Q408 200 408 155 V60 M92 340 V245 Q92 200 137 200 M363 200 Q408 200 408 245 V340" />
        </svg>
        <div className={s.mark}>
          <Image src="/brand/teracode-mark.png" width={64} height={64} alt="" unoptimized />
        </div>
        {productNames.map(name => {
          const Icon = productIcons[name];
          return (
            <a key={name} href={`/#${name.toLowerCase()}`}>
              <Icon aria-hidden />{name}
            </a>
          );
        })}
      </nav>
    </Painting>
  );
}

function DesignSketch() {
  return (
    <div>
      <div className={s.item}>
        <Image src="/brand/home/blooms.webp" alt="" width={74} height={82} unoptimized />
        <div><strong>Meadow print</strong><span>Framed · 12 × 16 in</span></div>
      </div>
      <div className={s.selected}>
        <Heart /> Save for later
        <MousePointer2 className={s.cursor} fill="currentColor" />
      </div>
    </div>
  );
}

function BuildSketch() {
  return (
    <>
      <div className={s.caption}><FileCode2 /> saved-items.ts</div>
      <pre className={s.code}><code><b>async function</b> saveItem(id) {"{"}{"\n"}
        {"  "}<b>await</b> saved.add(id){"\n"}
        {"  "}showMessage(<em>&quot;Item saved&quot;</em>){"\n"}
        {"}"}</code></pre>
    </>
  );
}

function WatchSketch() {
  return (
    <>
      <div className={s.caption}><Activity /> Failed saves</div>
      <svg viewBox="0 0 300 98" className={s.chart} aria-hidden>
        <path stroke="var(--line)" d="M0 10H300 M0 48H300 M0 86H300" strokeDasharray="4 4" />
        <path d="M0 80H36L44 74L52 80H80L88 76L94 80H125L132 70L140 80H166L174 75L180 80H198L210 58L219 64L232 8L244 36L252 30L260 57L268 49L278 74L286 80H300" fill="none" stroke="var(--aui-focus)" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="232" cy="8" r="5" fill="var(--aui-danger)" stroke="white" strokeWidth="2" />
      </svg>
      <div className={s.times}><span>10 am</span><span>11 am</span><span>Noon</span></div>
    </>
  );
}

const illustrations = { Design: DesignSketch, Build: BuildSketch, Watch: WatchSketch };

const facts = [
  ["2", "versions, side by side", "The code before your change and the code with it, so you know what your change did."],
  ["2×", "for every result", "What we report on your change came out the same twice, each time on a clean copy."],
  ["1", "second opinion", "Another AI reads the proof before it counts. If it disagrees, a person decides."],
  ["0", "guesses that block you", "Unless your admin asks for more, only a proven problem fails the check. The rest is a question or listed as not checked."],
];

const questions = [
  ["How is TeraCode different from other AI reviewers?", "It compares. TeraCode runs the code before your change and the code with it, then repeats the result on a clean copy before it reports a problem. You see the output from both."],
  ["How long does a review take?", "In our own tests, two to three minutes for small pull requests and about 10 to 20 minutes for large ones. That’s slower than a tool that only reads, because TeraCode sets up your app and runs it."],
  ["Will it block my team from merging?", "Unless you change it, its GitHub check fails only for a serious problem it proved. Your admin can make that stricter, or let nothing fail it. GitHub stops a merge only if your branch rules require the check."],
  ["What if it can’t run my app?", "It tells you what is missing and how to try again. A check that couldn’t run never counts as a pass."],
  ["What does it cost?", `${teamRate}. ${aiUsage} ${billingMessage}`],
  ["Which TeraCode products can I use today?", "Review is available now for GitHub pull requests. Sandbox is in a private pilot for developers building AI agents. Design, Build and Watch are coming soon."],
];

export function Homepage() {
  return (
    <>
      <div className={s.suite}>
        <section className={s.hero}>
          <div className={`${s.intro} ${p.intro}`}>
            <Badge size="md">AI code review for GitHub</Badge>
            <h1>Proof, <span>before you merge.</span></h1>
            <p>TeraCode Review runs your pull request next to the version before it, and shows you exactly what your change broke.</p>
            <div className={s.actions}>
              <Start>Try Review</Start>
              <Link href="/#how" className={`ui-buttonc ${home.cta}`} data-size="lg" data-variant="secondary">
                See how it works <ArrowDown size={16} aria-hidden />
              </Link>
            </div>
            <p className={p.terms}>{freeStart} You bring your own AI key.</p>
          </div>
          <div className={p.art}><Painting art="field" priority><HeroRun /></Painting></div>
        </section>
      </div>

      <section className={home.section}>
        <div className={p.head}>
          <h2>Most reviewers give you an opinion. <span>TeraCode gives you a result.</span></h2>
        </div>
        <dl className={p.facts} data-rise-each>
          {facts.map(([figure, name, text]) => (
            <div key={name}><dt>{figure}</dt><dd><strong>{name}</strong>{text}</dd></div>
          ))}
        </dl>
      </section>

      <div className={home.band}>
        <section className={home.section}><ReviewComment /></section>
      </div>

      <section id="how" className={home.section}>
        <div className={p.head}>
          <h2>How a finding <span>earns its place.</span></h2>
          <p>Follow one pull request that retries a payment. It’s a made-up example, reviewed the way every pull request is.</p>
        </div>
        <ReviewSteps />
      </section>

      <div className={home.band}>
        <section id="compare" className={home.section}>
          <div className={p.head}>
            <h2>Others check your change. <span>We compare it with before.</span></h2>
          </div>
          <CompareTable rows={comparison} from={sources} brief />
          <div className={p.more}><GuideLink href="/compare" secondary>See the full comparison</GuideLink></div>
        </section>
      </div>

      <section id="start" className={home.section}>
        <div className={p.start}>
          <div>
            <h2>Your first review, <span>in three steps.</span></h2>
            <p className={p.price}>Team costs {teamRate}. {aiUsage} {billingMessage}</p>
            <div className={s.actions}>
              <Start>Try Review</Start>
              <GuideLink href="/pricing" secondary>See pricing</GuideLink>
            </div>
          </div>
          <ol>
            <li><h3>Connect GitHub</h3><p>Choose the repositories TeraCode may read.</p></li>
            <li><h3>Add your AI key</h3><p>Reviews run on your own provider account, so you see what they cost.</p></li>
            <li><h3>Open a pull request</h3><p>TeraCode starts by itself and answers on the pull request.</p></li>
          </ol>
        </div>
      </section>

      <div className={home.band}>
        <section id="products" className={`${home.section} ${s.suite}`}>
          <div className={p.head}>
            <h2>A sandbox for AI agents. <span>Now in private pilot.</span></h2>
            <p>Building your own agent? Give it a Linux workspace to run code, try two approaches on the same files and compare the results.</p>
            <div className={guide.actions}>
              <GuideLink href={sandboxPath} secondary>Explore TeraCode Sandbox</GuideLink>
            </div>
          </div>
          <div className={p.next} data-rise-each>
            {upcomingProducts.map(name => {
              const Illustration = illustrations[name];
              return (
                <article key={name}>
                  <Painting art={products[name].art}>
                    <Card aria-hidden="true" className={s.sketchCard}><Illustration /></Card>
                  </Painting>
                  <h3>{name}<Badge size="md">Coming soon</Badge></h3>
                  <p>{products[name].description}</p>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <section id="faq" className={`${home.section} ${s.faq}`}>
        <h2>Questions, <span>answered.</span></h2>
        <Questions items={questions} path="/" />
      </section>
      <section id="contact" className={`${home.section} ${s.contact}`}>
        <div className={s.closing}>
          <div>
            <h2>See a finding <span>for yourself.</span></h2>
            <p>Try a checkout that charges a customer twice. Switch to the fixed version and see the difference. No sign-in required.</p>
            <div className={s.actions}>
              <GuideLink href={`${reviewPath}#sample-review`}>Try the sample</GuideLink>
              <Start secondary href={MAIL_CONTACT}>Contact us</Start>
            </div>
          </div>
          <Painting art="flowers">
            <Image src="/brand/home/reviews.webp" width={1440} height={960} alt="A sample TeraCode workspace with pull requests awaiting review" unoptimized />
          </Painting>
        </div>
      </section>
    </>
  );
}
