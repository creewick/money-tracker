export const GAUGE_MOTION = {
  overshoot: 0.22,
  rise: 0.38,
  settle: 0.3,
  easePower: 3,
  endMargin: 2,
  sampleRate: 60,
  forecastPause: 0.15,
} as const;

export const GAUGE_MOTION_END = GAUGE_MOTION.rise + GAUGE_MOTION.settle;
