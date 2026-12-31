"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button-clean";
import { Card } from "@/components/ui/card-clean";
import s from "./guide.module.css";

const example = "Retry checkout when the payment provider times out. If the first payment succeeded but the response was lost, the customer should still see only one charge.";

export function PrExample() {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(example);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <Card className={s.example}>
      <div className={s.between}>
        <strong>Example PR description</strong>
        <Button variant="secondary" onClick={copy} onBlur={() => setStatus("idle")}
          icon={status === "copied" ? <Check /> : <Copy />}>
          {status === "copied" ? "Copied" : "Copy"}
        </Button>
      </div>
      <p>{example}</p>
      <span role="status" className={status === "manual" ? undefined : "sr-only"}>
        {status === "copied" && "Description copied."}
        {status === "manual" && "Clipboard unavailable. Select the description above to copy it manually."}
      </span>
    </Card>
  );
}
