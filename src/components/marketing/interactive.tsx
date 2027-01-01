"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { reviewPath, sandboxPath, upcomingProducts } from "@/content/marketing-products";
import { Badge } from "@/components/ui/badge-clean";
import { APP_LOGIN, APP_SANDBOX, MAIL_SANDBOX } from "@/lib/app";
import { Button } from "@/components/ui/button-clean";

import { useRef, useState } from "react";
import { ArrowRight, ChevronDown, GitPullRequest, Menu, Terminal, X } from "lucide-react";
import { Brand, Start, productIcons } from "./artwork";
import s from "./homepage.module.css";

export function Header() {
  const path = usePathname();
  const isSandbox = path === sandboxPath;
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const product = useRef<HTMLDetailsElement>(null);
  function close() {
    setOpen(false);
    if (product.current) product.current.open = false;
  }
  return (
    <header className={s.header}
      onClick={(event) => { if ((event.target as Element).closest("a")) close(); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (open) trigger.current?.focus();
        else product.current?.querySelector("summary")?.focus();
        close();
      }}>
      <div className={s.bar}>
        <Brand />
        <Button type="button" variant="ghost" size="lg" className={s.hamburger} ref={trigger}
          aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="navigation"
          onClick={() => setOpen(!open)} icon={open ? <X /> : <Menu />} />
        <nav aria-label="Main" id="navigation" data-open={open}>
          <div className={s.links}>
            <details ref={product} onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
            }}>
              <summary>Products <ChevronDown size={14} aria-hidden /></summary>
              <div className={s.catalog}>
                <Link className={s.productRow} href={sandboxPath}>
                  <Terminal size={18} aria-hidden />Sandbox
                  <ArrowRight size={16} aria-hidden />
                </Link>
                <Link className={s.productRow} href={reviewPath}>
                  <GitPullRequest size={18} aria-hidden />Review
                  <ArrowRight size={16} aria-hidden />
                </Link>
                <ul className={s.upcoming}>
                  {upcomingProducts.map(name => {
                    const Icon = productIcons[name];
                    return (
                      <li key={name} className={s.productRow}>
                        <Icon size={18} aria-hidden />{name}
                        <Badge>Coming soon</Badge>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </details>
            {isSandbox ? (
              <>
                <Link href={`${path}#workflow`}>How it works</Link>
                <Link href={`${path}#api`}>REST API</Link>
                <Link href={`${path}#pricing`}>Pricing</Link>
                <Link href={`${path}#limits`}>Limits</Link>
              </>
            ) : path === reviewPath ? (
              <>
                <Link href={`${reviewPath}#workflow`}>How it works</Link>
                <Link href={`${reviewPath}#compare`}>Compare</Link>
                <Link href={`${reviewPath}#pricing`}>Pricing</Link>
                <Link href={`${reviewPath}#faq`}>FAQ</Link>
              </>
            ) : (
              <>
                <Link href={reviewPath}>Review</Link>
                <Link href={sandboxPath}>Sandbox</Link>
                <Link href="/security">Security</Link>
                <Link href="/about-us">About</Link>
              </>
            )}
          </div>
          <div className={s.actions}>
            {isSandbox ? (
              <><a href={APP_SANDBOX}>Open Sandbox</a><Start href={MAIL_SANDBOX}>Request access</Start></>
            ) : (
              <><a href={APP_LOGIN}>Sign in</a><Start>Try Review</Start></>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
