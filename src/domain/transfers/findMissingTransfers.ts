import type { Account } from '../accounts/Account';
import type { Ledger } from '../summary/Ledger';
import { cardOperations } from './cardOperations';
import { findFundingCard } from './findFundingCard';
import { isCovered } from './isCovered';
import type { MissingTransfer } from './MissingTransfer';
import { unmatchedTopUps } from './unmatchedTopUps';

export function findMissingTransfers(ledger: Ledger): MissingTransfer[] {
  const deposits = ledger.accounts.filter((a) => a.kind === 'deposit' && a.bank === 'freedom');
  const cards = ledger.accounts.filter((a) => a.kind === 'card' && a.bank === 'freedom');
  const debits = cards.flatMap((card) => cardOperations(ledger, card.id));
  const topUps = deposits.flatMap((d) => (ledger.deposits.get(d.id)?.topUps ?? []).map(from(d)));
  return unmatchedTopUps(topUps, debits).flatMap((topUp) => toTransfer(ledger, topUp));
}

const from = (deposit: Account) => (topUp: { date: string; value: number }) => ({
  ...topUp,
  deposit,
});

type TopUp = { date: string; value: number; deposit: Account };

function toTransfer(ledger: Ledger, { date, value, deposit }: TopUp): MissingTransfer[] {
  const accountId = findFundingCard(ledger, deposit);
  if (accountId === null || !isCovered(ledger, accountId, date)) return [];
  return [{ accountId, date, amount: -value }];
}
