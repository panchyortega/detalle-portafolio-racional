import type { SelectOption } from "@racional/ui";

interface TitledOption<T extends string> {
  value: T;
  title: string;
  subtitle: string;
}

export function toSelectOption<T extends string>(
  option: TitledOption<T>,
  trailing?: string,
): SelectOption<T> {
  return { value: option.value, label: option.title, description: option.subtitle, trailing };
}
