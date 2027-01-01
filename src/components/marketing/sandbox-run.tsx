"use client";

import { RotateCcw, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card } from "@/components/ui/card-clean";
import { useTake } from "./use-take";
import s from "./home.module.css";

const runs = [
  ["original.py", "99 of 100 orders", "neutral"],
  ["fix.py", "100 of 100 orders", "success"],
  ["Your starting files", "Unchanged", "neutral"],
] as const;

/** A fictional comparison in a sandbox. It plays in CSS, so it reads complete without scripting or motion. */
export function SandboxRun() {
  const { ref, take, play } = useTake<HTMLDivElement>();
  return (
    <Card className={s.run} role="group" aria-label="Example sandbox run">
      <div className={s.runTop} ref={ref}>
        <span><Terminal aria-hidden />Two scripts, the same file</span>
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
        <div className={s.verdict} data-good>
          <strong>Keep fix.py</strong>
          <p>Both scripts finished without an error. Only one imported every order.</p>
        </div>
      </div>
    </Card>
  );
}
