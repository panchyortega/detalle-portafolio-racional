import type { ChangeEvent } from "react";

export interface TextFieldLike<TError> {
  state: { value: string; meta: { errors: readonly TError[] } };
  handleChange: (value: string) => void;
  handleBlur: () => void;
}

export type FieldState = "error" | "default";

export interface TextFieldBinding {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  state: FieldState;
  hint: string | undefined;
}

export interface SelectFieldBinding {
  value: string;
  onValueChange: (value: string) => void;
  state: FieldState;
}

export function firstErrorMessage<TError>(
  errors: readonly TError[],
): string | undefined {
  const [first] = errors;
  if (first instanceof Object && "message" in first) {
    return String(first.message);
  }
  return first ? String(first) : undefined;
}

function fieldStateFor<TError>(errors: readonly TError[]): FieldState {
  return errors.length > 0 ? "error" : "default";
}

export function textFieldProps<TError>(
  field: TextFieldLike<TError>,
): TextFieldBinding {
  return {
    value: field.state.value,
    onChange: (event) => field.handleChange(event.target.value),
    onBlur: field.handleBlur,
    state: fieldStateFor(field.state.meta.errors),
    hint: firstErrorMessage(field.state.meta.errors),
  };
}

export function selectFieldProps<TError>(
  field: TextFieldLike<TError>,
): SelectFieldBinding {
  return {
    value: field.state.value,
    onValueChange: field.handleChange,
    state: fieldStateFor(field.state.meta.errors),
  };
}
