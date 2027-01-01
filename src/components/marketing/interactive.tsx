"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { reviewPath, sandboxPath, upcomingProducts } from "@/content/marketing-products";
import { Badge } from "@/components/ui/badge-clean";
import Image from "next/image";
import { APP_LOGIN, APP_SANDBOX, MAIL_SANDBOX } from "@/lib/app";
import { Button } from "@/components/ui/button-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";

import { useRef, useState } from "react";
import {
  ChevronDown, Menu, X, Check, ArrowRight,
  GitPullRequest, Terminal, Folder, MessageCircle, ChartColumn,
} from "lucide-react";
import { Brand, Painting, Start, productIcons } from "./artwork";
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
                <Link href={`${path}#faq`}>FAQ</Link>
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

const views = [
  {
    value: "reviews", label: "Reviews", icon: <GitPullRequest size={18} />, art: "mist",
    title: "See which pull requests need you.",
    points: [
      ["Start with blockers", "See which changes need a fix before they can merge."],
      ["Read the result", "Open a review to see what ran and what the tests found."],
      ["Check the revision", "Spot reviews that are out of date after a new push."],
    ],
  },
  {
    value: "projects", label: "Projects", icon: <Folder size={18} />, art: "field",
    title: "Keep related repositories together.",
    points: [
      ["Group your code", "Put the web app and its API in one project."],
      ["Share setup notes", "Tell TeraCode how to start services your tests need."],
      ["Find past results", "Browse recordings, screenshots and output by project."],
    ],
  },
  {
    value: "home", label: "Chat", icon: <MessageCircle size={18} />, art: "pastel",
    title: "Ask a question about your code.",
    points: [
      ["Choose a project", "Give TeraCode the context for your question."],
      ["Ask about a review", "Find out which steps triggered a bug."],
      ["Plan the fix", "Talk through a change before you make it."],
    ],
  },
  {
    value: "analytics", label: "Analytics", icon: <ChartColumn size={18} />, art: "blooms",
    title: "See what happens after review.",
    points: [
      ["Track coverage", "See how many merged pull requests had a review."],
      ["Follow findings", "Compare issues your team fixed with those they dismissed."],
      ["Look for patterns", "Filter by project and time period to see what changed."],
    ],
  },
];

const tabs = views.map(({ value, label, icon }) => ({
  value, label, icon, controls: `tour-${value}`,
}));

export function ProductTour() {
  const [selection, select] = useState(views[0].value);
  const [visible, show] = useState(views[0].value);
  const panels = useRef<HTMLDivElement>(null);
  const latest = useRef(selection);

  async function choose(value: string) {
    latest.current = value;
    select(value);
    // A direct link to #workflow can put the controls on screen before preloading finishes.
    const images = panels.current?.querySelectorAll<HTMLImageElement>(`[data-view="${value}"] img`);
    const pending = Array.from(images ?? []).filter(image => !image.complete);
    if (pending.length) await Promise.allSettled(pending.map(image => image.decode()));
    if (latest.current === value) show(value);
  }

  return (
    <div className={s.tour} ref={panels}>
      <SegmentedControl
        kind="tabs"
        options={tabs}
        className={s.tabs}
        value={selection}
        onChange={choose}
        aria-label="Explore TeraCode"
        variant="tray"
        fullWidth
        size="lg"
      />
      {views.map(view => (
        <div key={view.value} id={`tour-${view.value}`} role="tabpanel" aria-label={view.label} data-view={view.value} className={s.tourBody} data-swap hidden={visible !== view.value}>
          <div>
            <h3>{view.title}</h3>
            {view.points.map(([name, text]) => (
              <div className={s.point} key={name}>
                <Check size={20} />
                <h4>{name}</h4><p>{text}</p>
              </div>
            ))}
            <Start />
          </div>
          <Painting art={view.art} priority>
            <Image className={s.screen} src={`/brand/home/${view.value}.webp`} alt={`Sample workspace in ${view.label}`}
              width={1440} height={960} decoding="sync" unoptimized preload />
          </Painting>
        </div>
      ))}
    </div>
  );
}
