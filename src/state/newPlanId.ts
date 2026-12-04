const ID_LENGTH = 8;

export function newPlanId(): string {
  return `p${crypto.randomUUID().replaceAll('-', '').slice(0, ID_LENGTH)}`;
}
