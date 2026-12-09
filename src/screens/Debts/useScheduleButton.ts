import type { DebtBalance } from '../../domain/debts/DebtBalance';
import type { DebtSide } from '../../domain/debts/DebtSide';
import styles from './Debts.module.css';
import { useScheduleDebt } from './useScheduleDebt';

const LABELS = { open: 'Открыть план возврата', create: 'Запланировать возврат' } as const;

type Attributes = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function useScheduleButton(
  debt: DebtBalance,
  side: DebtSide,
  scheduled: boolean,
): Attributes {
  const onClick = useScheduleDebt(debt, side);
  const label = scheduled ? LABELS.open : LABELS.create;
  return { type: 'button', className: styles.schedule, 'aria-label': label, onClick };
}
