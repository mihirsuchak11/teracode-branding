"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Card } from "@/components/ui/card-clean";
import { Painting } from "./artwork";
import s from "./home.module.css";

const steps = [
  {
    title: "It reads what you asked for.",
    text: "The pull request says what should happen. TeraCode turns that into things it can try.",
    card: (
      <>
        <p className={s.cardName}>From the pull request</p>
        <blockquote>“If the first payment went through, the customer should still see only one charge.”</blockquote>
      </>
    ),
  },
  {
    title: "It runs both versions.",
    text: "The same steps run on the code before your change and on the code with it. The difference is what you changed.",
    card: (
      <>
        <p className={s.cardName}>Pay once, lose the receipt, retry</p>
        <dl className={s.pair}>
          <div><dt>Before</dt><dd>1 charge</dd></div>
          <div data-bad><dt>After</dt><dd>2 charges</dd></div>
        </dl>
      </>
    ),
  },
  {
    title: "It runs them again.",
    text: "A result on your change has to come out the same on a second clean copy. If it doesn’t, it settles nothing.",
    card: (
      <>
        <p className={s.cardName}>With your change</p>
        <ul>
          <li><span>First clean copy</span><Badge size="md" tone="danger">2 charges</Badge></li>
          <li><span>Second clean copy</span><Badge size="md" tone="danger">2 charges</Badge></li>
        </ul>
      </>
    ),
  },
  {
    title: "A second AI checks the proof.",
    text: "It sees the commands and what they printed, but not what the first AI expected. If it disagrees, a person decides.",
    card: (
      <>
        <p className={s.cardName}>Second AI</p>
        <blockquote>“One payment, two charge IDs. The output shows a second charge.”</blockquote>
      </>
    ),
  },
];

export function ReviewSteps() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  // The step crossing the middle of the screen owns the picture beside it.
  useEffect(() => {
    const items = [...list.current!.children];
    const seen = new IntersectionObserver(() => {
      const passed = items.filter(item => item.getBoundingClientRect().top <= innerHeight / 2).length;
      setActive(Math.max(0, passed - 1));
    }, { rootMargin: "-50% 0px -50% 0px" });
    for (const item of items) seen.observe(item);
    return () => seen.disconnect();
  }, []);

  return (
    <div className={s.steps}>
      <ol ref={list}>
        {steps.map((step, index) => (
          <li key={step.title} data-active={index === active}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <div className={s.inline}><Painting art="mist"><Card className={s.stepCard}>{step.card}</Card></Painting></div>
          </li>
        ))}
      </ol>
      <div className={s.stage} aria-hidden>
        <Painting art="mist">
          {steps.map((step, index) => (
            <Card key={step.title} className={s.stepCard}
              data-place={index === active ? "now" : index < active ? "past" : "next"}>{step.card}</Card>
          ))}
        </Painting>
      </div>
    </div>
  );
}
