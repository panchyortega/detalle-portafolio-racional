import { useRef, type ReactNode } from "react";
import { Button, type ButtonProps } from "../button/button";

export interface FilePickerProps {
  accept: string;
  children: ReactNode;
  state?: ButtonProps["state"];
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  onSelect: (file: File) => void;
}

export function FilePicker({
  accept,
  children,
  state = "idle",
  variant = "secondary",
  size = "small",
  onSelect,
}: FilePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <Button
        variant={variant}
        size={size}
        state={state}
        onClick={() => inputRef.current?.click()}
      >
        {children}
      </Button>
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onSelect(file);
          event.target.value = "";
        }}
      />
    </>
  );
}
