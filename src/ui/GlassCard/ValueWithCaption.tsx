import { CardCaption } from './CardCaption';
import { CardValue } from './CardValue';
import styles from './GlassCard.module.css';

type Props = { value: string; unit?: string | undefined; caption: string; inline?: boolean };

export function ValueWithCaption({ inline = false, ...text }: Props): React.JSX.Element {
  return (
    <div className={styles.valueRow} data-inline={inline}>
      <CardValue unit={text.unit}>{text.value}</CardValue>
      <CardCaption>{text.caption}</CardCaption>
    </div>
  );
}
