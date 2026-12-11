export interface RangeBarGeometry {
  bandLeftPct: number;
  bandWidthPct: number;
  markerPct: number;
  status: "low" | "normal" | "high";
}

/** Compute clamped percentage positions for a bullet-style vital range bar. */
export function rangeBarGeometry(value: number, low: number, high: number): RangeBarGeometry {
  const span = Math.max(high - low, 1e-6);
  const axisMin = low - span * 0.5;
  const axisMax = high + span * 0.5;
  const axisSpan = axisMax - axisMin;
  const clampPct = (v: number) => Math.max(0, Math.min(100, ((v - axisMin) / axisSpan) * 100));

  const bandLeftPct = clampPct(low);
  const bandRightPct = clampPct(high);
  const markerPct = clampPct(value);
  const status = value < low ? "low" : value > high ? "high" : "normal";

  return {
    bandLeftPct,
    bandWidthPct: bandRightPct - bandLeftPct,
    markerPct,
    status,
  };
}
