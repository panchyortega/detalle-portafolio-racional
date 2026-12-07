export interface LineChartDatum {
  timestamp: number;
  value: number;
  contributions?: number | null;
  lower?: number;
  upper?: number;
  phase?: string;
  listedAt?: number;
}
