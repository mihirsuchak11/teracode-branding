import { Badge } from "@/components/ui/badge-clean";
import { Painting, Start } from "@/components/marketing/artwork";
import { GuideLink } from "@/components/marketing/guide-link";
import { LineMap } from "@/components/marketing/line";
import { reviewPath, sandboxPath } from "@/content/marketing-products";
import { MAIL_CONTACT } from "@/lib/app";
import { buildMetadata } from "@/lib/metadata";
import guide from "@/components/marketing/guide.module.css";
import s from "@/components/marketing/company.module.css";
import v from "@/components/marketing/vision.module.css";

const description = "TeraCode is building one family of tools for the whole road from idea to shipped.";

export const metadata = buildMetadata({
  title: "About TeraCode",
  description,
  path: "/about-us",
  brandSuffix: false,
});

const facts = [
  ["What you can use today", "TeraCode Sandbox is in a private pilot for developers building AI agents. Review runs your GitHub pull request next to the version before it and shows what your change broke."],
  ["What comes next", "Board, Builder and Cloud are coming soon. We mark them that way until you can use them."],
  ["Who it is for", "Everyone who makes software, from one person with an AI agent to a team with many repositories."],
];

export default function AboutPage() {
  return (
    <>
      <section className={guide.page}>
        <div className={guide.intro}>
          <Badge size="md">About</Badge>
          <h1>Less waiting, <span>for everyone who makes software.</span></h1>
          <p>{description} Sandbox and Review are the first two.</p>
          <div className={guide.actions}>
            <GuideLink href={sandboxPath}>See Sandbox</GuideLink>
            <GuideLink href={reviewPath} secondary>See Review</GuideLink>
            <Start secondary href={MAIL_CONTACT}>Contact us</Start>
          </div>
        </div>
        <div className={v.scene} style={{ marginTop: 48 }}><Painting art="field" priority><LineMap /></Painting></div>
      </section>
      <section className={`${guide.page} ${s.facts}`}>
        {facts.map(([title, text]) => (
          <div key={title}><h2>{title}</h2><p>{text}</p></div>
        ))}
      </section>
    </>
  );
}
