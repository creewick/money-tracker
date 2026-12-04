const LOCKOUT_MINUTES_AFTER_FAILURE = { fifth: 1, sixth: 5, seventh: 15, later: 60 } as const;

export const PASSCODE = {
  length: 4,
  biometricAttempts: 3,
  defaultLockAfterMinutes: 5,
  freeFailures: 4,
  lockoutStepsMinutes: Object.values(LOCKOUT_MINUTES_AFTER_FAILURE),
} as const;
