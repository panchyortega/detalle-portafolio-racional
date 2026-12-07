import { Slider as SliderPrimitive } from "@base-ui/react/slider";

export type SliderProps = Omit<
  SliderPrimitive.Root.Props<number>,
  "className" | "value" | "defaultValue" | "onValueChange"
> & {
  value: number;
  onValueChange: (value: number) => void;
  "aria-label": string;
};

export function Slider({ value, onValueChange, "aria-label": ariaLabel, ...props }: SliderProps) {
  return (
    <SliderPrimitive.Root
      className="w-full"
      value={value}
      onValueChange={(next) => onValueChange(next)}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex h-6 w-full touch-none select-none items-center">
        <SliderPrimitive.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-background-tertiary">
          <SliderPrimitive.Indicator className="absolute h-full bg-content-positive" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          aria-label={ariaLabel}
          className="block size-5 rounded-full border-2 border-background-primary bg-content-positive shadow outline-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-border-focus"
        />
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}
