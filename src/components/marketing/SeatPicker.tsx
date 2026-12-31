"use client";

import { useState } from "react";
import { NumberInput } from "@/components/ui/number-input-clean";
import { monthlySeatUsd } from "@/content/pricing";
import s from "./homepage.module.css";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const maxSeats = Math.floor(Number.MAX_SAFE_INTEGER / monthlySeatUsd);

export function SeatPicker() {
  const [seats, setSeats] = useState(1);
  // AffectUI commits on a step, Enter or blur. Preview the total while typing too.
  const [draft, setDraft] = useState<string>();
  const count = draft === undefined ? seats : Number(draft.replaceAll(",", ""));
  const valid = Number.isInteger(count) && count > 0 && count <= maxSeats;

  return (
    <div className={s.calculator}>
      <div>
        <label htmlFor="seats">Seats</label>
        <NumberInput
          id="seats"
          className={s.seats}
          size="lg"
          min={1}
          max={maxSeats}
          locale="en-US"
          formatOptions={{ maximumFractionDigits: 0 }}
          value={seats}
          onInput={event => setDraft(event.currentTarget.value)}
          onValueChange={value => {
            setSeats(Math.round(value ?? 1));
            setDraft(undefined);
          }}
          onBlur={() => setDraft(undefined)}
          onKeyDown={event => {
            if (["Escape", "Enter", "Home", "End", "ArrowUp", "ArrowDown", "PageUp", "PageDown"].includes(event.key)) {
              setDraft(undefined);
            }
          }}
        />
      </div>
      <div>
        <label htmlFor="total">Monthly total</label>
        <output id="total" htmlFor="seats">{valid ? money.format(count * monthlySeatUsd) : "—"}</output>
      </div>
    </div>
  );
}
