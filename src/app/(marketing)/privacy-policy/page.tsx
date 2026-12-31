import { LegalPage } from "@/components/marketing/legal-page";
import { buildMetadata } from "@/lib/metadata";
import { privacyPolicy } from "@/content/legal";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How TeraCode collects, uses and protects information — including cloned pull requests, BYOK keys, and review sandboxes.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalPage doc={privacyPolicy} />;
}
