import { bindShortWords } from '../../../domain/overview/bindShortWords';
import { useTipFacts } from '../../../state/useTipFacts';
import { useTipOpen } from '../../../state/useTipOpen';
import { PlacedTip } from '../../../ui/Tooltip/PlacedTip';
import styles from './LayoutTip.module.css';

const TIP = {
  id: 'layout',
  icon: 'hand-heart',
  title: 'Настройте Сводку под себя',
  text: bindShortWords('Удерживайте карточку, чтобы изменить порядок или скрыть ненужные.'),
} as const;

export function LayoutTip(): React.JSX.Element | null {
  const { accounts } = useTipFacts();
  if (!useTipOpen('layout') || accounts === 0) return null;
  return <PlacedTip {...TIP} place={styles.underCard} />;
}
