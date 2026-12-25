export type ChargingInputs = { batteryKwh: number; currentPercent: number; targetPercent: number; chargerKw: number; vehicleLimitKw: number; efficiency: number };
export type ChargingResult = { energyKwh: number; effectiveKw: number; minutes: number };

export function estimateChargingTime(input: ChargingInputs): ChargingResult {
  const batteryKwh = Math.max(0, input.batteryKwh);
  const range = Math.max(0, Math.min(100, input.targetPercent) - Math.min(100, Math.max(0, input.currentPercent))) / 100;
  const efficiency = Math.max(0.01, input.efficiency);
  const effectiveKw = Math.max(0.01, Math.min(input.chargerKw, input.vehicleLimitKw));
  const energyKwh = batteryKwh * range / efficiency;
  return { energyKwh, effectiveKw, minutes: energyKwh / effectiveKw * 60 };
}

export type PortfolioInputs = { capital: number; locations: number; utilization: number; tariff: number; electricityCost: number; operatingCosts: number; reservePercent: number };
export function portfolioExample(input: PortfolioInputs) {
  const locations = Math.max(1, Math.round(input.locations));
  const energy = locations * 60 * 30 * Math.max(0, Math.min(1, input.utilization));
  const revenue = energy * Math.max(0, input.tariff);
  const electricity = energy * Math.max(0, input.electricityCost);
  const runningCosts = electricity + Math.max(0, input.operatingCosts);
  const reserve = Math.max(0, revenue - runningCosts) * Math.max(0, Math.min(1, input.reservePercent));
  return { energy, revenue, runningCosts, distributable: Math.max(0, revenue - runningCosts - reserve), reserve };
}
