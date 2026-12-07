const RANK_FORMATTER = new Intl.NumberFormat("es-CL");
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const DIGIT = /\d/;
const STAGGER_MS = 45;

export interface RankRollerProps {
  value: number;
  durationMs: number;
  prefix?: string;
}

export function formatRank(value: number, prefix = "#"): string {
  return `${prefix}${RANK_FORMATTER.format(value)}`;
}

export function RankRoller({ value, durationMs, prefix = "#" }: RankRollerProps) {
  const text = formatRank(value, prefix);
  const characters = [...text];

  return (
    <span className="inline-flex text-[3.25rem] leading-none font-bold tracking-tight text-content-primary tabular-nums">
      <span className="sr-only">{text}</span>
      {characters.map((character, index) =>
        DIGIT.test(character) ? (
          <span key={`${index}-${character}`} aria-hidden className="inline-block h-[1em] overflow-hidden">
            <span
              className="flex flex-col [animation:rank-roll_var(--rank-duration)_cubic-bezier(0.22,1,0.36,1)_var(--rank-delay)_both]"
              style={{
                "--rank-digit": Number(character),
                "--rank-duration": `${durationMs}ms`,
                "--rank-delay": `${index * STAGGER_MS}ms`,
              }}
            >
              {DIGITS.map((digit) => (
                <span key={digit} className="h-[1em]">
                  {digit}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={`${index}-${character}`} aria-hidden>
            {character}
          </span>
        ),
      )}
    </span>
  );
}
