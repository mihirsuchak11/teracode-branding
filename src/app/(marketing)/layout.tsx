import Link from "next/link";
import { Brand } from "@/components/marketing/artwork";
import { Header } from "@/components/marketing/interactive";
import { PageTransition } from "@/components/marketing/page-transition";
import { RiseOnScroll } from "@/components/marketing/motion";
import { reviewPath, sandboxPath, upcomingProducts } from "@/content/marketing-products";
import { APP_LOGIN, MAIL_CONTACT } from "@/lib/app";
import s from "@/components/marketing/homepage.module.css";

export const viewport = { themeColor: "#fbfaf6", colorScheme: "light" };

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site} id="top">
      <a className="sr-only focus:not-sr-only" href="#content">Skip to content</a>
      <Header />
      <main id="content" tabIndex={-1}><PageTransition>{children}</PageTransition></main>
      <RiseOnScroll />
      <footer className={s.footer}>
        <div className={s.section}>
          <div>
            <Brand />
            <p>Proof, before you merge.</p>
          </div>
          <nav aria-label="Products">
            <h3>Products</h3>
            <Link href={reviewPath}>Review</Link>
            <Link href={sandboxPath}>Sandbox</Link>
            <div className={s.soonGroup}>
              <span>Coming soon</span>
              {upcomingProducts.map(name => <span key={name}>{name}</span>)}
            </div>
          </nav>
          <nav aria-label="Review">
            <h3>Review</h3>
            <Link href={`${reviewPath}#workflow`}>How it works</Link>
            <Link href={`${reviewPath}#controls`}>Review settings</Link>
            <Link href={`${reviewPath}#integrations`}>Integrations</Link>
          </nav>
          <nav aria-label="Resources">
            <h3>Resources</h3>
            <Link href="/#products">All products</Link>
            <Link href="/compare">Compare</Link>
            <Link href="/security">Security</Link>
            <a href={MAIL_CONTACT}>Contact us</a>
            <Link href={`${reviewPath}#faq`}>Review FAQ</Link>
          </nav>
          <nav aria-label="Account">
            <h3>Account</h3>
            <Link href="/pricing">Pricing</Link>
            <a href={APP_LOGIN}>Sign in</a>
          </nav>
          <small>
            © 2026 TeraCode
            <Link href="/about-us">About</Link>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-of-service">Terms</Link>
          </small>
        </div>
      </footer>
    </div>
  );
}
