export type StorageLimitCode = 'invalid-key' | 'value-too-long' | 'too-many-keys';

export class StorageLimitError extends Error {
  readonly code: StorageLimitCode;

  constructor(code: StorageLimitCode, message: string) {
    super(message);
    this.name = 'StorageLimitError';
    this.code = code;
  }
}
