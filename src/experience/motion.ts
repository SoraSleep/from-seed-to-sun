/** Premium motion identity — motion-design skill. One source for HUD + world. */
export const MOTION = {
  signatureEase: "cubic-bezier(0.4, 0, 0.2, 1)",
  overshoot: 0,
  micro: 0.12,
  standard: 0.48,
  macro: 1.8,
  /** ~1.6s weather settle (on-screen ease-in-out) */
  seasonLambda: 0.65,
  windGrass: 0.45,
  windCanopy: 0.28,
  grassAmp: 0.07,
  canopyAmp: 0.035,
  koiPeriodA: 18,
  koiPeriodB: 25,
  waterFluid: 1.5,
  fogGas: 2.0,
  woodRigid: 1.2,
} as const;
