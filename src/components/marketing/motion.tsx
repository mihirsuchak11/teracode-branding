"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import "./motion.css";

/**
 * Lets blocks below the first screen rise into place as the reader reaches them.
 * Only blocks nobody has seen yet are hidden, so the page is whole without scripting.
 */
export function RiseOnScroll() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blocks = [...document.querySelectorAll<HTMLElement>("main section > *, main [data-rise-each] > *")]
      .filter(block => !block.matches("[data-rise-each], :has([data-rise-each])") && block.getBoundingClientRect().top > innerHeight);
    const watcher = new IntersectionObserver(entries => {
      const arrived = entries.filter(entry => entry.isIntersecting || entry.boundingClientRect.top < 0);
      arrived.forEach((entry, index) => {
        const block = entry.target as HTMLElement;
        watcher.unobserve(block);
        block.style.setProperty("--rise-delay", `${Math.min(index, 6) * 70}ms`);
        block.dataset.rise = "in";
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    for (const block of blocks) {
      block.dataset.rise = "wait";
      watcher.observe(block);
    }
    return () => {
      watcher.disconnect();
      for (const block of blocks) delete block.dataset.rise;
    };
  }, [path]);
  return null;
}
