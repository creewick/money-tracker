export function operationRef(accountId: string, operationKey: string): string {
  return `${accountId}|${operationKey}`;
}
