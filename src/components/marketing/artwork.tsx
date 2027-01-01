import { ArrowUpRight, Cloud, CodeXml, SquareKanban } from "lucide-react";
import Link from "next/link";
import { APP_LOGIN } from "@/lib/app";
import Image from "next/image";
import type { ReactNode } from "react";
import s from "./homepage.module.css";

export const productIcons = { Board: SquareKanban, Builder: CodeXml, Cloud };

export function Brand() {
  return (
    <Link href="/#top" className={s.brand}>
      <Image src="/brand/teracode-mark.png" alt="" width={30} height={30} unoptimized />
      TeraCode
    </Link>
  );
}

// Keep navigation as real links using the Clean button styles loaded by Header.
export function Start({ children = "Try TeraCode", href = APP_LOGIN, secondary = false }: {
  children?: string;
  href?: string;
  secondary?: boolean;
}) {
  return (
    <a className={`ui-buttonc ${s.cta}`} data-variant={secondary ? "secondary" : "primary"} data-size="lg" href={href}>
      {children}<ArrowUpRight aria-hidden size={16} />
    </a>
  );
}

export function Painting({ art, children, priority = false }: { art: string; children: ReactNode; priority?: boolean }) {
  return (
    <div className={s.painting} data-painting>
      <Image src={`/brand/home/${art}.webp`} alt="" fill unoptimized preload={priority} />
      {children}
    </div>
  );
}
