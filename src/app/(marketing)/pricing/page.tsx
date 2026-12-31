import { Plus } from "lucide-react";
import { TeamPricing, pricingQuestions } from "@/components/marketing/pricing";
import s from "@/components/marketing/homepage.module.css";
import { aiUsage, teamDescription } from "@/content/pricing";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "TeraCode Review pricing",
  description: `${teamDescription} Bring your own AI key. ${aiUsage}`,
  path: "/pricing",
  brandSuffix: false,
});

export default function PricingPage() {
  return (
    <>
      <TeamPricing standalone />
      <section id="faq" className={`${s.section} ${s.pricingFaq}`}>
        <h2>Pricing questions</h2>
        <div className={s.questions}>
          {pricingQuestions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<Plus aria-hidden size={20} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
