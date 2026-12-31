import { Badge } from "@/components/ui/badge-clean";
import { Start } from "@/components/marketing/artwork";
import { GuideLink } from "@/components/marketing/guide-link";
import { ProductMap } from "@/components/marketing/homepage";
import { reviewPath, sandboxPath } from "@/content/marketing-products";
import { teamDescription } from "@/content/pricing";
import { MAIL_CONTACT } from "@/lib/app";
import { buildMetadata } from "@/lib/metadata";
import guide from "@/components/marketing/guide.module.css";
import s from "@/components/marketing/company.module.css";

const description = "TeraCode is building a software factory: one place to design, build, check and watch software.";

export const metadata = buildMetadata({
  title: "About TeraCode",
  description,
  path: "/about-us",
  brandSuffix: false,
});

const facts = [
  ["What you can use today", "TeraCode Sandbox is in a private pilot for developers building AI agents. Review runs your GitHub pull request next to the version before it and shows what your change broke."],
  ["What comes next", "Design, Build and Watch are coming soon. We mark them that way until you can use them."],
  ["What Review costs", `${teamDescription} You bring your own AI key and pay your AI provider directly.`],
];

export default function AboutPage() {
  return (
    <>
      <section className={`${guide.page} ${guide.split}`}>
        <div className={guide.intro}>
          <Badge size="md">About</Badge>
          <h1>A software factory <span>that starts with proof.</span></h1>
          <p>{description} Review is our first product.</p>
          <div className={guide.actions}>
            <GuideLink href={sandboxPath}>See Sandbox</GuideLink>
            <GuideLink href={reviewPath} secondary>See Review</GuideLink>
            <Start secondary href={MAIL_CONTACT}>Contact us</Start>
          </div>
        </div>
        <ProductMap />
      </section>
      <section className={`${guide.page} ${s.facts}`}>
        {facts.map(([title, text]) => (
          <div key={title}><h2>{title}</h2><p>{text}</p></div>
        ))}
      </section>
    </>
  );
}
