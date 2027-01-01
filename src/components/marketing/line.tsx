import Link from "next/link";
import { stops } from "@/content/marketing-products";
import s from "./line.module.css";

function Stop({ stop, children, className }: { stop: (typeof stops)[number]; children: React.ReactNode; className?: string }) {
  return <Link className={className} href={"href" in stop ? stop.href : "/#next"}>{children}</Link>;
}

const soon = (stop: (typeof stops)[number]) => !("href" in stop) || undefined;

/** The road from idea to shipped. The dot, one change, travels it once. */
export function LineMap() {
  return (
    <div className={s.sheet}>
      <nav className={s.map} aria-label="The line from idea to shipped">
        <span className={s.end}>Idea</span>
        <div className={s.track}>
          <ol>
            {stops.map(stop => (
              <li key={stop.name} data-soon={soon(stop)}>
                <Stop stop={stop}>
                  <span className={s.verb}>{stop.verb}</span>
                  <span className={s.node} aria-hidden />
                  <span className={s.name}>{stop.name}</span>
                  <span className={s.state}>{stop.state}</span>
                </Stop>
              </li>
            ))}
          </ol>
          <span className={s.trip} aria-hidden><span className={s.dot} /></span>
        </div>
        <span className={s.end}>Shipped</span>
      </nav>
      <ul className={s.key}>
        <li><i data-kind="here" aria-hidden />Solid is here today</li>
        <li><i data-kind="soon" aria-hidden />Dashed is coming soon</li>
        <li><i data-kind="dot" aria-hidden />The dot is your change</li>
      </ul>
    </div>
  );
}

/** The same line under the header. Its dot crosses as the page is read. */
export function LineBar() {
  return (
    <nav className={s.bar} aria-label="The line, in short">
      <div className={s.track}>
        <ol>
          {stops.map(stop => (
            <li key={stop.name} data-soon={soon(stop)}><Stop stop={stop}>{stop.verb}</Stop></li>
          ))}
        </ol>
        <span className={s.trip} aria-hidden><span className={s.dot} /></span>
      </div>
    </nav>
  );
}
