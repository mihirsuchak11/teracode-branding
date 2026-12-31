export const monthlySeatUsd = 20;
export const seatPrice = `$${monthlySeatUsd}`;
export const teamRate = `${seatPrice} per seat per month`;
export const teamDescription = `The Team plan for TeraCode Review costs ${teamRate}.`;
export const aiUsage = "You pay your AI provider directly for what the reviews use.";

// Only a build with billing explicitly enabled should offer the Team plan. The three free pull requests are the app's own rule.
export const billingOpen = process.env.NEXT_PUBLIC_BILLING_OPEN === "true";
export const freeStart = billingOpen ? "Your first 3 pull requests are free." : "TeraCode charges nothing today.";
export const billingMessage = billingOpen
  ? "The first 3 pull requests in each workspace are free. After that, a workspace admin starts Team in Settings → Billing."
  : `Billing isn't open yet. ${freeStart}`;
