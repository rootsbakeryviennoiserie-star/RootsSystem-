"use client";

import { useState } from "react";

export function StarInput({ name, max = 5 }: { name: string; max?: number }) {
  const [value, setValue] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-1">
      <input type="hidden" name={name} value={value} />
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} estrela${n > 1 ? "s" : ""}`}
          onClick={() => setValue(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          className="text-3xl leading-none transition"
        >
          <span className={(hover || value) >= n ? "text-dourado" : "text-texto/20"}>★</span>
        </button>
      ))}
    </div>
  );
}
