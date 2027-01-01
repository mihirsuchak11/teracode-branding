import Image from "next/image";
import { reviewPath } from "@/content/marketing-products";
import { Painting, Start } from "./artwork";
import { PrExample } from "./pr-example";
import { Questions } from "./questions";
import guide from "./guide.module.css";
import home from "./homepage.module.css";
import suite from "./suite.module.css";
import v from "./vision.module.css";

const questions = [
  ["Do I need to write tests first?", "No. Review uses the tests you have and makes its own checks from the pull request."],
  ["Will it block a merge?", "Its GitHub check fails only for a serious problem it proved, unless your admin asks for more. GitHub blocks the merge only if your branch rules require that check."],
  ["What if a check can’t run?", "Review says what’s missing and how to retry. It never counts as a pass."],
  ["Is it only for web apps?", "No. It also checks APIs, command-line tools, libraries and background jobs."],
  ["What happens when I push again?", "A new review checks the new code, and whether the earlier problems still happen."],
  ["Does it change my code?", "No. It can suggest a fix. You decide what to change, and a person decides the merge."],
];

export function ReviewTeam() {
  return (
    <div className={home.band}>
      <section id="team" className={home.section}>
        <div className={v.open}>
          <article>
            <div>
              <h2>Your team <span>sets the rules.</span></h2>
              <p>Admins choose which problems must be fixed before a merge, who can act on a review, and how much to spend on AI.</p>
              <p>Results show up on GitHub, in TeraCode and in Slack.</p>
            </div>
            <Painting art="mist">
              <Image className={home.screen} src="/brand/home/reviews.webp" alt="A list of reviews in TeraCode, with sample pull requests"
                width={1440} height={960} unoptimized />
            </Painting>
          </article>
        </div>
      </section>
    </div>
  );
}

export function ReviewStart() {
  return (
    <section id="getting-started" className={home.section}>
      <div className={guide.split}>
        <div className={guide.intro}>
          <h2>Start with a small pull request.</h2>
          <p>Pick one where you know what should happen. Connect the GitHub repository, add your AI key, and say in the pull request what the change should do.</p>
          <div className={guide.actions}><Start>Try Review</Start></div>
        </div>
        <Painting art="daisies"><PrExample /></Painting>
      </div>
    </section>
  );
}

export function ReviewFaq() {
  return (
    <section id="faq" className={`${home.section} ${suite.faq}`}>
      <h2>Questions</h2>
      <Questions items={questions} path={reviewPath} />
    </section>
  );
}
