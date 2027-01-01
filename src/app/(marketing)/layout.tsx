import Link from "next/link";
import { Brand } from "@/components/marketing/artwork";
import { Header } from "@/components/marketing/interactive";
import { PageTransition } from "@/components/marketing/page-transition";
import { RiseOnScroll } from "@/components/marketing/motion";
import { reviewPath, sandboxPath, upcomingProducts } from "@/content/marketing-products";
import { APP_LOGIN, APP_SANDBOX, MAIL_CONTACT, MAIL_SANDBOX } from "@/lib/app";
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
            <p>Tools that take the waiting out of making software.</p>
          </div>
          <nav aria-label="Products">
            <h3>Products</h3>
            <Link href={sandboxPath}>Sandbox</Link>
            <Link href={reviewPath}>Review</Link>
            <Link href="/">All products</Link>
            <div className={s.soonGroup}>
              <span>Coming soon</span>
              {upcomingProducts.map(name => <span key={name}>{name}</span>)}
            </div>
          </nav>
          <nav aria-label="Sandbox">
            <h3>Sandbox</h3>
            <Link href={`${sandboxPath}#workflow`}>How it works</Link>
            <Link href={`${sandboxPath}#api`}>REST API</Link>
            <Link href={`${sandboxPath}#pricing`}>Sandbox pricing</Link>
            <Link href={`${sandboxPath}#limits`}>Pilot limits</Link>
            <a href={MAIL_SANDBOX}>Request access</a>
          </nav>
          <nav aria-label="Review">
            <h3>Review</h3>
            <Link href={`${reviewPath}#workflow`}>How it works</Link>
            <Link href="/compare">Compare</Link>
            <Link href="/pricing">Review pricing</Link>
            <Link href="/security">Security</Link>
            <Link href={`${reviewPath}#faq`}>Review FAQ</Link>
          </nav>
          <nav aria-label="Account">
            <h3>Account</h3>
            <a href={APP_SANDBOX}>Open Sandbox</a>
            <a href={APP_LOGIN}>Sign in</a>
            <a href={MAIL_CONTACT}>Contact us</a>
          </nav>
          <small>
            © 2027 TeraCode
            <Link href="/about-us">About</Link>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-of-service">Terms</Link>
          </small>
        </div>
      </footer>
    </div>
  );
}
