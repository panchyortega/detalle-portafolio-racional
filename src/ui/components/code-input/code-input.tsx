import type { VariantProps } from "class-variance-authority";
import { OTPField } from "@base-ui/react/otp-field";
import { codeInputBoxVariants } from "./code-input.variants";

export interface CodeInputProps extends VariantProps<typeof codeInputBoxVariants> {
  length: number;
  value: string;
  onChange: (value: string) => void;
  name?: string;
}

export function CodeInput({ length, value, onChange, state, name }: CodeInputProps) {
  const slots = Array.from({ length }, (slot, index) => index);

  return (
    <OTPField.Root
      className="flex w-full gap-3"
      length={length}
      value={value}
      onValueChange={(next) => onChange(next)}
      validationType="numeric"
      autoComplete="one-time-code"
      name={name}
    >
      {slots.map((index) => (
        <OTPField.Input
          key={index}
          autoFocus={index === 0}
          className={codeInputBoxVariants({ state })}
          aria-label={`Dígito ${index + 1} de ${length}`}
        />
      ))}
    </OTPField.Root>
  );
}
