import { ArrowRight } from "lucide-react";
import Link from "next/link";
import s from "./homepage.module.css";

export function GuideLink({ href, children, secondary = false }: {
  href: string;
  children: string;
  secondary?: boolean;
}) {
  return (
    <Link href={href} className={`ui-buttonc ${s.cta}`} data-variant={secondary ? "secondary" : "primary"} data-size="lg">
      {children}<ArrowRight aria-hidden size={16} />
    </Link>
  );
}
