export const CLP_PREFIX = "CLP";

export function formatClp(value: number): string {
  return `${CLP_PREFIX} ${value.toLocaleString("es-CL", { maximumFractionDigits: 0 })}`;
}
