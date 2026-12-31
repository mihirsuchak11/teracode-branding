import { ViewTransition, type ReactNode } from "react";

/** Cross-fades one page into the next. The header stays where it is. */
export function PageTransition({ children }: { children: ReactNode }) {
  return <ViewTransition default="page-change">{children}</ViewTransition>;
}
