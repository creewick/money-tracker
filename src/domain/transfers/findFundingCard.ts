import type { Account } from '../accounts/Account';
import type { Ledger } from '../summary/Ledger';
import { cardOperations } from './cardOperations';

export function findFundingCard(ledger: Ledger, deposit: Account): string | null {
  const cards = ledger.accounts.filter((a) => a.kind === 'card' && a.bank === deposit.bank);
  const scored = cards.map(({ id }) => ({ id, links: linksTo(ledger, id, deposit.identifier) }));
  const [best] = scored.sort((a, b) => b.links - a.links);
  if (best === undefined || (best.links === 0 && cards.length > 1)) return null;
  return best.id;
}

function linksTo(ledger: Ledger, cardId: string, identifier: string | null): number {
  if (identifier === null) return 0;
  return cardOperations(ledger, cardId).filter((o) => o.merchant.includes(identifier)).length;
}
