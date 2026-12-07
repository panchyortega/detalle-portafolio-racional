import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Icon } from "../icons/icons";
import { checkboxVariants } from "./checkbox.variants";

export type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "className">;

export function Checkbox(props: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root className={checkboxVariants()} {...props}>
      <CheckboxPrimitive.Indicator className="flex items-center justify-center">
        <Icon name="check" size="xs" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
