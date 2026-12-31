import Image from "next/image";
import { Terminal, Heart, MousePointer2, FileCode2, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge-clean";
import { Card } from "@/components/ui/card-clean";
import { productNames, products, reviewPath, sandboxPath, upcomingProducts } from "@/content/marketing-products";
import { Painting, productIcons } from "./artwork";
import { SandboxAccess, SandboxApi, SandboxFaq } from "./sandbox";
import { GuideLink } from "./guide-link";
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
            <a key={name} href={name === "Review" ? reviewPath : `/#${name.toLowerCase()}`}>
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

export function Homepage() {
  return (
    <>
      <div className={s.suite}>
        <section className={s.hero}>
          <div className={`${s.intro} ${p.intro}`}>
            <Badge size="md">TeraCode Sandbox · Private pilot</Badge>
            <h1>A sandbox for <span>AI agents.</span></h1>
            <p>Give your agent a Linux workspace. It can write files, run Python and compare two fixes on copies of the same data.</p>
            <SandboxAccess />
            <p className={p.terms}>Bash, Python and SQLite included. No external network access.</p>
          </div>
          <div className={p.art}>
            <Painting art="field" priority>
              <Card className={p.run} role="group" aria-label="Example sandbox run">
                <div className={p.runTop}><span><Terminal aria-hidden />Example · clean.py</span><Badge>Python</Badge></div>
                <dl>
                  <div><dt>Input</dt><dd>100 rows</dd></div>
                  <div><dt>Duplicates found</dt><dd>3 rows</dd></div>
                  <div><dt>Saved to clean.csv</dt><dd>97 rows</dd></div>
                  <div><dt>Exit code</dt><dd><Badge size="md">0</Badge></dd></div>
                </dl>
              </Card>
            </Painting>
          </div>
        </section>
      </div>

      <section id="workflow" className={home.section}>
        <div id="how" className={p.start}>
          <div>
            <h2>Try a different approach. <span>Keep the original files.</span></h2>
            <p className={p.price}>Suppose your agent needs to clean up a CSV. How can it check whether a new script accidentally drops valid rows?</p>
            <GuideLink href={`${sandboxPath}#workflow`} secondary>See a comparison</GuideLink>
          </div>
          <ol>
            <li><h3>Run a script</h3><p>Write a sample file and a script to a Firecracker microVM. Read the output, errors and exit code after each command.</p></li>
            <li><h3>Stop, resume or fork</h3><p>Stop the workspace to keep its files on the host. Resume to continue with those files or fork a copy to try a different cleanup rule.</p></li>
            <li><h3>Compare the results</h3><p>Run both scripts on separate copies of your starting files. Have each one print the rows it removed so your agent can spot a mistake.</p></li>
          </ol>
        </div>
      </section>

      <SandboxApi />
      <section id="products" className={`${home.section} ${s.suite}`}>
        <div className={p.head}>
          <h2>Build your own agent <span>or review a pull request.</span></h2>
          <p>Use Sandbox to run your agent’s code. For GitHub pull requests, TeraCode Review runs the code before and after a change and shows what broke.</p>
          <div className={guide.actions}>
            <GuideLink href={sandboxPath}>Explore Sandbox</GuideLink>
            <GuideLink href={reviewPath} secondary>Explore Review</GuideLink>
          </div>
        </div>
        <div className={p.next} data-rise-each>
          {upcomingProducts.map(name => {
            const Illustration = illustrations[name];
            return (
              <article key={name} id={name.toLowerCase()}>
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
      <SandboxFaq path="/" />
    </>
  );
}
