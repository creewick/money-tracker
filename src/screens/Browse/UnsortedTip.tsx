import { unsortedTipText } from '../../domain/tips/unsortedTipText';
import { useTipFacts } from '../../state/useTipFacts';
import { useTipOpen } from '../../state/useTipOpen';
import styles from './Browse.module.css';
import { PlacedTip } from '../../ui/Tooltip/PlacedTip';

const LOOK = { id: 'unsorted', icon: 'circle-help' } as const;

export function UnsortedTip(): React.JSX.Element | null {
  const { unsorted } = useTipFacts();
  if (!useTipOpen('unsorted') || unsorted === 0) return null;
  const title = 'Разберите операции без категории';
  const text = unsortedTipText(unsorted);
  return <PlacedTip {...LOOK} place={styles.operationsTip} title={title} text={text} />;
}
