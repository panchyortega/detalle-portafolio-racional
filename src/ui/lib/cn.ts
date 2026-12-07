import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const TYPOGRAPHY_PATTERN =
  /^(paragraph|label|heading|display)-(xxlarge|xlarge|large|medium|small|xsmall)$/;

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: [(value: string) => TYPOGRAPHY_PATTERN.test(value)] }],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
