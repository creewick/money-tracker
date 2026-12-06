import { Page } from '../../ui/Page/Page';
import { MonthsCategories } from './MonthsCategories';
import { MonthsChartSection } from './MonthsChartSection';
import type { MonthsData } from './MonthsData';
import { MonthsSpanBar } from './MonthsSpanBar';
import { MONTH_LOOKS } from './MONTH_LOOKS';
import type { MonthKind } from '../../domain/monthly/MonthKind';
import { useMonthsView } from './useMonthsView';

type Props = { data: MonthsData; kind: MonthKind };

export function MonthsView({ data, kind }: Props): React.JSX.Element {
  const view = useMonthsView(data, kind);
  const controls = view.wide ? { start: <MonthsSpanBar {...view} /> } : {};
  return (
    <Page title={MONTH_LOOKS[kind].title} aside={<MonthsChartSection {...view} />} {...controls}>
      <MonthsCategories {...view} />
    </Page>
  );
}
