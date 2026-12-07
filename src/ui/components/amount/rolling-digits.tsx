import { RollingDigit } from "./rolling-digit";

const DIGIT = /\d/;

export function RollingDigits({ value }: { value: string }) {
  return (
    <span className="tabular-nums" aria-label={value}>
      {[...value].map((char, index) =>
        DIGIT.test(char) ? (
          <RollingDigit key={`${index}-${value.length}`} value={char} />
        ) : (
          <span key={`${index}-${char}`}>{char}</span>
        ),
      )}
    </span>
  );
}
