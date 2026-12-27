"use client";

import { MAX_QUANTITY } from "@/lib/bag";
import { SIZE_UNSURE, sizes } from "@/lib/site";

export function SizeSelect({ value, onChange, invalid, describedBy, selectRef }) {
  return (
    <label className="block min-w-0 text-sm font-medium">
      Size (EU)
      <select
        ref={selectRef}
        className="field mt-1 font-normal aria-[invalid=true]:border-2 aria-[invalid=true]:border-red-800"
        value={value}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Choose</option>
        {sizes.map((size) => (
          <option key={size}>{size}</option>
        ))}
        <option value={SIZE_UNSURE}>Not Sure</option>
      </select>
    </label>
  );
}

export function Quantity({ value, onChange, name }) {
  const step = "grid size-[46px] place-items-center text-lg disabled:opacity-40";
  return (
    <div role="group" aria-label={`Quantity of ${name}`}>
      <span className="block text-sm font-medium" aria-hidden="true">
        Quantity
      </span>
      <div className="mt-1 flex w-fit items-center rounded-lg border border-muted bg-paper">
        <button
          type="button"
          className={step}
          aria-label="One fewer"
          disabled={value <= 1}
          onClick={() => onChange(value - 1)}
        >
          −
        </button>
        <span aria-live="polite" className="min-w-6 text-center tabular-nums">
          {value}
        </span>
        <button
          type="button"
          className={step}
          aria-label="One more"
          disabled={value >= MAX_QUANTITY}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
