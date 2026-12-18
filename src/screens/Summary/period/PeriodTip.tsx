import { bindShortWords } from '../../../domain/overview/bindShortWords';
import type { Period } from '../../../domain/period/Period';
import { useTipOpen } from '../../../state/useTipOpen';
import { PlacedTip } from '../../../ui/Tooltip/PlacedTip';
import styles from './PeriodTip.module.css';

const TIP = {
  id: 'period',
  icon: 'sparkles',
  title: 'Итоги года готовы',
  text: bindShortWords('Смахни период, чтобы открыть любой месяц или весь год.'),
} as const;

type Props = { periods: readonly Period[] };

export function PeriodTip({ periods }: Props): React.JSX.Element | null {
  const open = useTipOpen('period');
  if (!open || !periods.some((period) => period.kind === 'year')) return null;
  return <PlacedTip {...TIP} place={styles.underPill} />;
}
