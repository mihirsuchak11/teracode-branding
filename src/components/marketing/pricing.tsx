import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card-clean";
import { Badge } from "@/components/ui/badge-clean";
import { Start } from "./artwork";
import { Check, Users } from "lucide-react";
import { billingMessage, billingOpen, seatPrice } from "@/content/pricing";
import { APP_BILLING, APP_LOGIN } from "@/lib/app";
import { SeatPicker } from "./SeatPicker";
import s from "./homepage.module.css";

export const pricingQuestions = [
  {
    question: "What does AI use cost me?",
    answer: "Your cost depends on your provider’s rates and how much AI your reviews use. Your provider bills you separately from the Team plan.",
  },
  {
    question: "Where do I start Team?",
    answer: billingOpen
      ? "Sign in to open Settings → Billing. If you’re new, create a workspace first. Only a workspace admin can start the plan."
      : "You can start using Review today. When billing opens, a workspace admin can start Team in the app under Settings → Billing.",
  },
];

const included = [
  "Pull request reviews for GitHub only",
  "Every change compared with the version before",
  "Each result repeated, then checked by a second AI",
  "Test results and command output",
  "Recorded browser steps when available",
];

export function TeamPricing({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section id="pricing" className={`${s.section} ${s.pricing}`} data-short={!standalone || undefined} aria-labelledby="pricing-title">
      <div className={s.planIntro}>
        <div className={s.heading}>
          <Badge size="md">Pricing</Badge>
          <Title id="pricing-title">One price <span>per seat.</span></Title>
        </div>
        <p>Bring your own AI key and pay that provider directly for what the reviews use.</p>
      </div>
      <div className={s.planArt}>
        <Card className={s.plan}>
          <CardHeader icon={<Users />} title="Team" />
          <CardContent>
            <p className={s.rate}><strong>{seatPrice}</strong> per seat per month</p>
            <p>Plus what your AI provider charges you.</p>
            <SeatPicker />
          </CardContent>
          <CardFooter>
            <Start href={billingOpen ? APP_BILLING : APP_LOGIN}>
              {billingOpen ? "Start Team" : "Start with Review"}
            </Start>
            <p className={s.notice}>{billingMessage}</p>
          </CardFooter>
        </Card>
      </div>
      {standalone && (
        <div className={s.included}>
          <h3>What’s included</h3>
          <ul>
            {included.map(item => <li key={item}><Check aria-hidden size={18} />{item}</li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
