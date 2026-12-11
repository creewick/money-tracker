import { bindScreen } from '../../../app/bindScreen';
import { Donut } from '../../../charts/Donut';
import { debtBalances } from '../../../domain/debts/debtBalances';
import { sumDebts } from '../../../domain/debts/sumDebts';
import { operationRecords } from '../../../domain/search/operationRecords';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { debtsColumns } from './debtsColumns';
import { debtsDonutParts } from '../../../ui/debtsDonutParts';
import { DebtsValues } from './DebtsValues';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Долги', hue: CARD_HUES.debts } as const;

export function debtsCard(input: SummaryInput): GlassCardProps | null {
  const totals = sumDebts(debtBalances(operationRecords(input.ledger, input.categories)));
  if (totals.youOwe === 0 && totals.owedToYou === 0) return null;
  const onOpen = bindScreen(input.open, { name: 'debts' });
  const children = <DebtsValues items={debtsColumns(totals)} />;
  const art = <Donut parts={debtsDonutParts(totals)} />;
  return { ...LOOK, children, art, small: { children: false }, onOpen };
}
