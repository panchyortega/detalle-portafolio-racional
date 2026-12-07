import { useId, type ComponentProps, type ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import {
  textareaContainerVariants,
  textareaFieldVariants,
} from "./textarea.variants";

export interface TextareaProps
  extends Omit<ComponentProps<"textarea">, "size" | "className" | "style">,
    VariantProps<typeof textareaContainerVariants> {
  label?: string;
  trailing?: ReactNode;
  grow?: "fixed" | "auto";
}

export function Textarea({
  variant,
  size,
  state,
  label,
  trailing,
  grow = "fixed",
  id,
  value,
  rows = 1,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const isAuto = grow === "auto";
  const fieldClass = textareaFieldVariants({ size, trailing: trailing ? "action" : "none" });

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label ? (
        <label htmlFor={textareaId} className="text-paragraph-small text-content-primary">
          {label}
        </label>
      ) : null}
      <div className={textareaContainerVariants({ variant, size, state })}>
        <div className="grid min-w-0 flex-1">
          <textarea
            id={textareaId}
            rows={rows}
            value={value}
            className={`${fieldClass} ${isAuto ? "col-start-1 row-start-1 overflow-hidden" : ""}`}
            {...props}
          />
          {isAuto ? (
            <span
              aria-hidden="true"
              className={`${fieldClass} col-start-1 row-start-1 invisible whitespace-pre-wrap break-words`}
            >
              {`${String(value ?? "")} `}
            </span>
          ) : null}
        </div>
        {trailing ? <span className="flex items-center">{trailing}</span> : null}
      </div>
    </div>
  );
}
