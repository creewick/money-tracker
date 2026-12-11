import { lastStatementDate } from '../../../domain/summary/lastStatementDate';
import { CardCaption } from '../../../ui/GlassCard/CardCaption';
import { ValueWithCaption } from '../../../ui/GlassCard/ValueWithCaption';
import { freshness } from './freshness';
import type { SummaryInput } from './SummaryInput';

export function StatementFreshness({ input }: { input: SummaryInput }): React.JSX.Element {
  const last = lastStatementDate(input.ledger);
  if (last === null) return <CardCaption>Выписок по карте ещё нет</CardCaption>;
  return <ValueWithCaption {...freshness(last, input.today)} inline />;
}
