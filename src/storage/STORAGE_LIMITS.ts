export const STORAGE_LIMITS = {
  keyPattern: /^[A-Za-z0-9_-]{1,128}$/,
  valueLength: 4096,
  keyCount: 1024,
} as const;
