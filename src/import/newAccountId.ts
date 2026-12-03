const ID_LENGTH = 8;

export function newAccountId(): string {
  return crypto.randomUUID().replaceAll('-', '').slice(0, ID_LENGTH);
}
