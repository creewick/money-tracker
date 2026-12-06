import { formatAmount } from '../../domain/format/formatAmount';
import { MonthFigure } from '../Months/MonthFigure';
import { selectedSaving } from './selectedSaving';
import type { SavingsViewProps } from './SavingsViewProps';
import styles from '../Months/Months.module.css';

export function SavingsTip(view: SavingsViewProps): React.JSX.Element | null {
  const saving = selectedSaving(view);
  if (saving === null) return null;
  return (
    <div className={styles.tip} style={{ '--share': saving.share }}>
      <MonthFigure label={saving.label} value={formatAmount(saving.amount)} />
    </div>
  );
}
