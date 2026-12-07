import { recurringTipText } from '../../domain/tips/recurringTipText';
import { useBalanceForecast } from '../../state/useBalanceForecast';
import styles from './Browse.module.css';
import { PlacedTip } from '../../ui/Tooltip/PlacedTip';

const LOOK = { id: 'recurring', icon: 'repeat', title: 'Проверьте регулярные платежи' } as const;

export function FoundRecurringTip(): React.JSX.Element | null {
  const count = useBalanceForecast()?.model.recurring.length ?? 0;
  if (count === 0) return null;
  return <PlacedTip {...LOOK} place={styles.plannedTip} text={recurringTipText(count)} />;
}
