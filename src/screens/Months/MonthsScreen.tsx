import type { MonthKind } from '../../domain/monthly/MonthKind';
import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { MONTH_LOOKS } from './MONTH_LOOKS';
import { MonthsView } from './MonthsView';
import { useMonthsData } from './useMonthsData';

const NO_DATA = 'Загрузите выписку, чтобы увидеть доходы и расходы по месяцам';

export function MonthsScreen({ kind }: { kind: MonthKind }): React.JSX.Element {
  const data = useMonthsData();
  if (data !== null) return <MonthsView data={data} kind={kind} />;
  return <Page title={MONTH_LOOKS[kind].title}>{<Placeholder text={NO_DATA} />}</Page>;
}
