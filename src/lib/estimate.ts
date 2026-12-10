export const fenceTypes = [
  { id: "chainLink", label: "Chain Link", min: 15, max: 25 },
  { id: "wood", label: "Privacy (Cedar)", min: 25, max: 45 },
  { id: "horizontalPrivacy", label: "Horizontal Privacy", min: 30, max: 50 },
  { id: "hogPanel", label: "Framed Hog Panel", min: 50, max: 70 },
  { id: "vinyl", label: "Vinyl / PVC", min: 35, max: 60 },
  { id: "aluminum", label: "Ornamental Aluminum", min: 40, max: 70 },
  { id: "composite", label: "Composite", min: 50, max: 85 },
] as const;

export const heights = [
  { id: "4", label: "4 ft (Standard)", multiplier: 1.0 },
  { id: "6", label: "6 ft (Privacy)", multiplier: 1.2 },
  { id: "8", label: "8 ft (Tall)", multiplier: 1.4 },
] as const;

export const GATE_COST = 300;

export type HeightId = (typeof heights)[number]["id"];

export function estimateRange(
  feet: number,
  rate: { min: number; max: number },
  heightId: HeightId,
  gates: number,
) {
  const multiplier = heights.find((h) => h.id === heightId)?.multiplier ?? 1;
  const gateCost = Math.max(0, gates) * GATE_COST;
  return {
    min: feet * rate.min * multiplier + gateCost,
    max: feet * rate.max * multiplier + gateCost,
  };
}

export function formatK(value: number) {
  if (value <= 0) return "$0";
  const k = Math.round(value / 1000);
  return k === 0 ? "< $1k" : `$${k}k`;
}
