import type { ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { Icon, type IconName } from "../icons/icons";
import { inputHintVariants } from "./input.variants";

export interface InputHintProps extends VariantProps<typeof inputHintVariants> {
  icon?: IconName;
  children: ReactNode;
}

export function InputHint({ icon, state, children }: InputHintProps) {
  return (
    <div className="flex w-full items-start gap-1">
      {icon ? (
        <span className={inputHintVariants({ state, className: "flex items-start py-[3px]" })}>
          <Icon name={icon} size="sm" />
        </span>
      ) : null}
      <p className={inputHintVariants({ state })}>{children}</p>
    </div>
  );
}
