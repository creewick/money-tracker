import { DEMO_ACCOUNTS } from './DEMO_ACCOUNTS';

export function isDemoAccount(id: string): boolean {
  return Object.values(DEMO_ACCOUNTS).some((account) => account.id === id);
}
