import { Cloud, FileCode2, SquareKanban } from "lucide-react";
import { Badge } from "@/components/ui/badge-clean";
import { Card } from "@/components/ui/card-clean";
import { products, reviewPath, sandboxPath, upcomingProducts } from "@/content/marketing-products";
import { MAIL_CONTACT } from "@/lib/app";
import { Painting, Start } from "./artwork";
import { GuideLink } from "./guide-link";
import { HeroRun } from "./hero-run";
import { Journey } from "./journey";
import { LineBar, LineMap } from "./line";
import { SandboxRun } from "./sandbox-run";
import home from "./homepage.module.css";
import s from "./suite.module.css";
import p from "./home.module.css";
import v from "./vision.module.css";

function BoardSketch() {
  return (
    <>
      <div className={s.caption}><SquareKanban /> This week</div>
      <dl className={p.glance}>
        <div><dt>Saved items</dt><dd>In review</dd></div>
        <div><dt>Gift cards</dt><dd>Building</dd></div>
        <div><dt>Order history</dt><dd>Agreed</dd></div>
      </dl>
    </>
  );
}

function BuilderSketch() {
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

function CloudSketch() {
  return (
    <>
      <div className={s.caption}><Cloud /> shop</div>
      <dl className={p.glance}>
        <div><dt>Saved items</dt><dd>Live</dd></div>
        <div><dt>Version before</dt><dd>Kept</dd></div>
      </dl>
    </>
  );
}

const illustrations = { Board: BoardSketch, Builder: BuilderSketch, Cloud: CloudSketch };

const principles = [
  "You see what ran and what it printed.",
  "The tools work on a copy. Your branch stays as it was.",
  "If something couldn’t be checked, it says so. That never counts as a pass.",
  "A person decides what ships.",
];

export function Homepage() {
  return (
    <>
      <section className={v.hero}>
        <div className={v.intro}>
          <h1>Software, <span>minus the waiting.</span></h1>
          <div>
            <p>TeraCode makes tools that keep your work moving, from idea to shipped. Review is live. Sandbox is in private pilot.</p>
            <div className={s.actions}>
              <Start>Try Review</Start>
              <GuideLink href={sandboxPath} secondary>See Sandbox</GuideLink>
            </div>
          </div>
        </div>
        <div className={v.scene}><Painting art="field" priority><LineMap /></Painting></div>
      </section>

      <LineBar />

      <section id="vision" className={home.section}>
        <div className={p.head}>
          <h2>Writing code is no longer the slow part.</h2>
          <p>Your agent finishes a change in minutes. Then it waits to be tried, checked and shipped. We’re taking the waiting out, for everyone who makes software.</p>
        </div>
        <div className={v.scene}><Painting art="meadow"><Journey /></Painting></div>
      </section>

      <div className={home.band}>
        <section id="products" className={home.section}>
          <div className={p.head}>
            <h2>Start with these two.</h2>
              <p>Each one works by itself.</p>
          </div>
          <div className={v.open} data-rise-each>
            <article>
              <div>
                <Badge size="md">Check · Live</Badge>
                <h3>Review <span>See what your change broke before you merge.</span></h3>
                <p>It runs your GitHub pull request next to the version before it.</p>
                <div className={s.actions}><GuideLink href={reviewPath}>See Review</GuideLink></div>
              </div>
              <Painting art="peonies"><HeroRun /></Painting>
            </article>
            <article>
              <div>
                <Badge size="md">Try · Private pilot</Badge>
                <h3>Sandbox <span>A small Linux computer for your AI agent.</span></h3>
                <p>It runs code and keeps its files. Copy it to try two fixes side by side.</p>
                <div className={s.actions}><GuideLink href={sandboxPath}>See Sandbox</GuideLink></div>
              </div>
              <Painting art="green"><SandboxRun /></Painting>
            </article>
          </div>
        </section>
      </div>

      <section id="next" className={`${home.section} ${s.suite}`}>
        <div className={p.head}><h2>These are next.</h2></div>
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

      <div className={home.band}>
        <section id="principles" className={home.section}>
          <div className={p.head}><h2>Every result comes with its proof.</h2></div>
          <ul className={p.promises} data-rise-each>
            {principles.map(text => <li key={text}>{text}</li>)}
          </ul>
        </section>
      </div>

      <section id="start" className={`${home.section} ${s.contact}`}>
        <div className={v.scene}>
          <Painting art="pastel">
            <div className={v.shipped}>
              <h2>Go ship something<i>.</i></h2>
              <p>Start with Review. All it needs is a GitHub repository and your own AI key.</p>
              <div className={s.actions}>
                <Start>Try Review</Start>
                <Start secondary href={MAIL_CONTACT}>Contact us</Start>
              </div>
            </div>
          </Painting>
        </div>
      </section>
    </>
  );
}
