"use client";

import { GitPullRequest, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card } from "@/components/ui/card-clean";
import { useTake } from "./use-take";
import s from "./home.module.css";

const runs = [
  ["Before your change", "1 charge", "neutral"],
  ["With your change", "2 charges", "danger"],
  ["With your change, run again", "2 charges", "danger"],
] as const;

/** A fictional review that plays once in CSS, so it reads complete without scripting or motion. */
export function HeroRun() {
  const { ref, take, play } = useTake<HTMLDivElement>();
  return (
    <Card className={s.run} role="group" aria-label="Example review">
      <div className={s.runTop} ref={ref}>
        <span><GitPullRequest aria-hidden />Retry checkout after a timeout</span>
        <Button variant="ghost" aria-label="Play again" onClick={play} icon={<RotateCcw />} />
      </div>
      <div key={take}>
        <dl>
          {runs.map(([name, value, tone], index) => (
            <div key={name} style={{ "--at": `${0.5 + index * 0.9}s` } as React.CSSProperties}>
              <dt>{name}</dt>
              <dd>
                <span className={s.running} aria-hidden>Running</span>
                <span className={s.value}><Badge size="md" tone={tone}>{value}</Badge></span>
              </dd>
            </div>
          ))}
        </dl>
        <div className={s.verdict}>
          <strong>Must fix</strong>
          <p>One customer pays once and gets charged twice. The version before your change doesn’t do that.</p>
        </div>
      </div>
    </Card>
  );
}
