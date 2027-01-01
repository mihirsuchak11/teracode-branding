import { Bug, CircleHelp, Lightbulb, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge-clean";
import { Card, CardContent, CardHeader } from "@/components/ui/card-clean";
import { Painting, Start } from "@/components/marketing/artwork";
import { GuideLink } from "@/components/marketing/guide-link";
import { sandboxPath } from "@/content/marketing-products";
import { CONTACT_EMAIL, MAIL_CONTACT } from "@/lib/app";
import { buildMetadata } from "@/lib/metadata";
import guide from "@/components/marketing/guide.module.css";

const description = "Questions about the Sandbox pilot or TeraCode Review? Write to the team by email.";

export const metadata = buildMetadata({
  title: "Contact TeraCode",
  description,
  path: "/contact-us",
  brandSuffix: false,
});

const topics = [
  [CircleHelp, "A question about Sandbox or Review"],
  [Bug, "Something that doesn’t work"],
  [Lightbulb, "A use case you’d like us to add"],
] as const;

export default function ContactPage() {
  return (
    <section className={`${guide.page} ${guide.split}`}>
      <div className={guide.intro}>
        <Badge size="md">Contact</Badge>
        <h1>Talk to <span>the team.</span></h1>
        <p>{description}</p>
        <div className={guide.actions}>
          <Start href={MAIL_CONTACT}>Email us</Start>
          <GuideLink href={`${sandboxPath}#limits`} secondary>Pilot limits</GuideLink>
        </div>
      </div>
      <Painting art="daisies" priority>
        <Card className={guide.checklist}>
          <CardHeader icon={<Mail />} title={<a href={MAIL_CONTACT}>{CONTACT_EMAIL}</a>} titleAs="p" />
          <CardContent>
            <ul>
              {topics.map(([Icon, text]) => <li key={text}><Icon size={18} aria-hidden />{text}</li>)}
            </ul>
          </CardContent>
        </Card>
      </Painting>
    </section>
  );
}
