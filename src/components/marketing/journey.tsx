"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button-clean";
import { stops } from "@/content/marketing-products";
import { useTake } from "./use-take";
import s from "./line.module.css";

function Road({ name, slow, take, children }: { name: string; slow?: boolean; take: number; children?: React.ReactNode }) {
  return (
    <div className={s.road} data-slow={slow}>
      <h3>{name}{children}</h3>
      <div className={s.track}>
        <ol>{stops.map(({ verb }) => <li key={verb}>{verb}</li>)}</ol>
        <span key={take} className={s.trip} aria-hidden><span className={s.dot} /></span>
      </div>
    </div>
  );
}

/** One change on two roads: one where it waits at every stop, one where it doesn’t. */
export function Journey() {
  const { ref, take, play } = useTake<HTMLDivElement>();
  return (
    <div className={s.journey} ref={ref}>
      <Road name="Today, a change waits at every stop" slow take={take}>
        <Button variant="ghost" aria-label="Play again" onClick={play} icon={<RotateCcw />} />
      </Road>
      <Road name="We want it to keep moving" take={take} />
    </div>
  );
}
