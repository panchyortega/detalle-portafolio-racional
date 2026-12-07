import { cn } from "../../lib/cn";
import { AMOUNT_SIZE_CLASS, type AmountSize } from "../amount/amount-size";

export interface CountUpProps {
  value: number;
  durationMs: number;
  prefix?: string;
  size?: AmountSize;
}

export function CountUp({ value, durationMs, prefix = "", size = "medium" }: CountUpProps) {
  return (
    <span className={cn("font-medium tabular-nums text-content-primary", AMOUNT_SIZE_CLASS[size])}>
      <span className="sr-only">{`${prefix}${value}`}</span>
      <span
        aria-hidden
        className="[animation:count-up_var(--count-up-duration)_cubic-bezier(0.33,1,0.68,1)_both] [counter-reset:count-up_var(--count-up-value)] after:content-[counter(count-up)]"
        style={{ "--count-up-to": value, "--count-up-duration": `${durationMs}ms` }}
      >
        {prefix}
      </span>
    </span>
  );
}
