export const RISK_METER_MAX = 10;

export interface RiskMeterProps {
  riskLevel: number;
  onChange?: (level: number) => void;
}

export function RiskMeter({ riskLevel, onChange }: RiskMeterProps) {
  return (
    <div
      className="flex items-center gap-1"
      role={onChange ? "radiogroup" : undefined}
      aria-label={`Nivel de riesgo ${riskLevel} de ${RISK_METER_MAX}`}
    >
      {Array.from({ length: RISK_METER_MAX }, (slot, index) => {
        const level = index + 1;
        const active = level <= riskLevel;
        const className = active
          ? "h-2 flex-1 rounded-full bg-content-brand"
          : "h-2 flex-1 rounded-full bg-background-tertiary";
        if (!onChange) return <span key={level} className={className} />;
        return (
          <button
            key={level}
            type="button"
            role="radio"
            aria-checked={level === riskLevel}
            aria-label={`Nivel ${level}`}
            className={`${className} cursor-pointer transition-colors`}
            onClick={() => onChange(level)}
          />
        );
      })}
    </div>
  );
}
