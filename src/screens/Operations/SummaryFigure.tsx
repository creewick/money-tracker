import { FigureValue } from './FigureValue';
import styles from './Operations.module.css';

type Props = { label: string; value: number };

export function SummaryFigure({ label, value }: Props): React.JSX.Element {
  return (
    <>
      <span className={styles.label}>{label}</span>
      <FigureValue value={value} />
    </>
  );
}
