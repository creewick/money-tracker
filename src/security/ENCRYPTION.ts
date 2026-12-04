export const ENCRYPTION = {
  cipher: 'AES-GCM',
  keyBits: 256,
  ivBytes: 12,
  derivation: 'PBKDF2',
  digest: 'SHA-256',
  iterations: 300_000,
  saltBytes: 16,
  compression: 'deflate-raw',
  sealedPrefix: 'e1:',
} as const;
