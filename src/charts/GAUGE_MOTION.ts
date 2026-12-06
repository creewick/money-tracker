export const GAUGE_MOTION = {
  overshoot: 0.22,
  rise: 0.38,
  settle: 0.5,
  easePower: 3,
  endMargin: 2,
  millisecondsPerSecond: 1000,
} as const;

export const GAUGE_MOTION_END = GAUGE_MOTION.rise + GAUGE_MOTION.settle;
