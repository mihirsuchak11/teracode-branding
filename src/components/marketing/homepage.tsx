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
import { Questions } from "./questions";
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
  ["Show the result.", "You see what ran and what it printed, not only an opinion about it."],
  ["Leave the original alone.", "Our tools try things on a copy. Your files and your branch stay as they were until you say otherwise."],
  ["Say what isn’t known.", "If something couldn’t be checked, we tell you. It never counts as a pass."],
  ["You decide what ships.", "The tools do the running and bring back the result. A person makes the call."],
];

const questions = [
  ["What can I use today?", "Review is open now. Sign in and connect a GitHub repository. Sandbox is in a private pilot, so ask us for access by email."],
  ["Do I need all of them?", "No. Each tool works by itself. Start with the stop where your changes wait the longest."],
  ["Who is TeraCode for?", "Everyone who makes software, from one person with an AI agent to a team with many repositories."],
  ["When will Board, Builder and Cloud be ready?", "We haven’t set dates. They stay marked as coming soon until you can use them."],
];

export function Homepage() {
  return (
    <>
      <section className={v.hero}>
        <div className={v.intro}>
          <h1>A shorter line <span>from idea to shipped.</span></h1>
          <div>
            <p>TeraCode is building one family of tools for the whole road. Sandbox and Review are here today.</p>
            <div className={s.actions}>
              <Start>Try Review</Start>
              <GuideLink href={sandboxPath} secondary>Explore Sandbox</GuideLink>
            </div>
          </div>
        </div>
        <div className={v.scene}><Painting art="field" priority><LineMap /></Painting></div>
      </section>

      <LineBar />

      <section id="vision" className={home.section}>
        <div className={p.head}>
          <h2>Writing code got fast. <span>Everything around it didn’t.</span></h2>
          <p>Ideas wait for a plan. Changes wait to be tried, checked and released. We want to take the waiting out, for everyone who makes software.</p>
        </div>
        <div className={v.scene}><Painting art="meadow"><Journey /></Painting></div>
      </section>

      <div className={home.band}>
        <section id="products" className={home.section}>
          <div className={p.head}>
            <h2>Two stops are open. <span>Three are on the way.</span></h2>
          </div>
          <div className={v.open} data-rise-each>
            <article>
              <div>
                <Badge size="md">Check · Here today</Badge>
                <h3>Review <span>See what your change does before it goes in.</span></h3>
                <p>It runs your GitHub pull request next to the version before it, and shows you what broke.</p>
                <div className={s.actions}><GuideLink href={reviewPath}>Explore Review</GuideLink></div>
              </div>
              <Painting art="peonies"><HeroRun /></Painting>
            </article>
            <article>
              <div>
                <Badge size="md">Try · Private pilot</Badge>
                <h3>Sandbox <span>A place for your AI agent to try things.</span></h3>
                <p>A Linux workspace that runs scripts and keeps its files. Fork it to compare two fixes on copies of the same data.</p>
                <div className={s.actions}><GuideLink href={sandboxPath}>Explore Sandbox</GuideLink></div>
              </div>
              <Painting art="green"><SandboxRun /></Painting>
            </article>
          </div>
        </section>
      </div>

      <section id="next" className={`${home.section} ${s.suite}`}>
        <div className={p.head}><h2>Next on the line. <span>Plan, build and ship.</span></h2></div>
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
          <div className={p.head}><h2>Faster only counts <span>if you can trust it.</span></h2></div>
          <div className={p.answers} data-rise-each>
            {principles.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </section>
      </div>

      <section id="faq" className={`${home.section} ${s.faq}`}>
        <h2>Questions, <span>answered.</span></h2>
        <Questions items={questions} path="/" />
      </section>

      <section id="start" className={`${home.section} ${s.contact}`}>
        <div className={v.scene}>
          <Painting art="pastel">
            <div className={v.shipped}>
              <h2>Shipped<i>.</i></h2>
              <p>Start with the stop you need today.</p>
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
