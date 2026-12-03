import type { Account } from '../../domain/accounts/Account';

export type AccountSectionProps = { account: Account; update: (patch: Partial<Account>) => void };
