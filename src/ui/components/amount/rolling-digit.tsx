const DIGITS = [..."0123456789"];

export function RollingDigit({ value }: { value: string }) {
  return (
    <span className="inline-flex h-[1lh] flex-col overflow-hidden align-top">
      <span
        className="translate-y-[calc(var(--digit)*-1lh)] transition-transform duration-300 ease-out"
        style={{ "--digit": value }}
      >
        {DIGITS.map((digit) => (
          <span key={digit} className="block h-[1lh]">
            {digit}
          </span>
        ))}
      </span>
    </span>
  );
}
