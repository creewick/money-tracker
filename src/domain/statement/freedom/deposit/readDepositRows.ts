import type { TextLine } from '../../TextLine';
import type { FreedomDepositRow } from './FreedomDepositRow';
import { readDepositAnchors } from './readDepositAnchors';

type Place = { page: number; y: number };

export function readDepositRows(lines: readonly TextLine[]): FreedomDepositRow[] {
  const anchors = readDepositAnchors(lines);
  const owners = lines.map((line) => ({ text: line.text, owner: nearest(anchors, line) }));
  return anchors.map((anchor) => {
    const own = owners.filter(({ owner }) => owner === anchor).map(({ text }) => text);
    return { date: anchor.date, amount: anchor.amount, description: own.join(' ') };
  });
}

function nearest<T extends Place>(anchors: readonly T[], { page, y }: Place): T | undefined {
  const samePage = anchors.filter((anchor) => anchor.page === page);
  return samePage.sort((a, b) => Math.abs(a.y - y) - Math.abs(b.y - y))[0];
}
