import { useState } from "react";
import { IconButton } from "../icon-button/icon-button";
import { Input, type InputProps } from "../input/input";
import { InputHint, type InputHintProps } from "../input/input-hint";
import type { IconName } from "../icons/icons";

export interface PasswordHint {
  text: string;
  state?: InputHintProps["state"];
  icon?: IconName;
}

export interface PasswordInputProps
  extends Omit<InputProps, "type" | "trailing" | "hint"> {
  hints?: PasswordHint[];
}

export function PasswordInput({
  hints,
  size = "large",
  ...props
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  const input = (
    <Input
      type={isVisible ? "text" : "password"}
      size={size}
      trailing={
        <IconButton
          variant="plain"
          icon={isVisible ? "eye" : "eyeOff"}
          iconSize="lg"
          aria-label={isVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
          onClick={() => setIsVisible((value) => !value)}
        />
      }
      {...props}
    />
  );

  if (!hints || hints.length === 0) return input;

  return (
    <div className="flex w-full flex-col gap-2">
      {input}
      {hints.map((hint) => (
        <InputHint key={hint.text} icon={hint.icon} state={hint.state}>
          {hint.text}
        </InputHint>
      ))}
    </div>
  );
}
