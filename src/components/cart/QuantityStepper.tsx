"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

type Props = {
  value: number;
  onChange: (value: number) => void;
  label: string;
  max?: number;
};

export function QuantityStepper({ value, onChange, label, max = 9999 }: Props) {
  // draft lets the box be empty while the person is typing
  const [draft, setDraft] = useState<string | null>(null);

  function handleType(raw: string) {
    const digits = raw.replace(/\D/g, "").slice(0, 4);
    if (digits === "") {
      setDraft("");
      return;
    }
    const n = Math.min(parseInt(digits, 10), max);
    setDraft(String(n));
    if (n >= 1) onChange(n);
  }

  return (
    <div
      className="inline-flex items-center border border-line bg-white"
      role="group"
      aria-label={`Quantity for ${label}`}
    >
      <button
        type="button"
        onClick={() => {
          setDraft(null);
          onChange(value - 1);
        }}
        aria-label={`Decrease ${label}`}
        className="flex size-11 items-center justify-center transition-colors hover:bg-sand"
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={draft ?? String(value)}
        onChange={(e) => handleType(e.target.value)}
        onFocus={(e) => e.target.select()}
        onBlur={() => setDraft(null)}
        aria-label={`Quantity for ${label}`}
        className="h-11 w-16 bg-transparent text-center text-base font-medium tabular-nums outline-none sm:w-20"
      />
      <button
        type="button"
        onClick={() => {
          setDraft(null);
          onChange(Math.min(value + 1, max));
        }}
        disabled={value >= max}
        aria-label={`Increase ${label}`}
        className="flex size-11 items-center justify-center transition-colors hover:bg-sand disabled:opacity-40"
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}