import type { OperationsState } from '../../../domain/summary/OperationsState';
import { UploadIcon } from '../../../ui/icons/UploadIcon';
import styles from './OperationsFoot.module.css';

type Props = { state: OperationsState; text: string };

function needsUpload({ kind }: OperationsState): boolean {
  return kind === 'empty' || kind === 'stale';
}

function UploadVerdict({ text }: { text: string }): React.JSX.Element {
  return (
    <div className={styles.line}>
      <span className={styles.upload}>
        <UploadIcon />
      </span>
      <span className={styles.title}>{text}</span>
    </div>
  );
}

export function OperationsVerdict({ state, text }: Props): React.JSX.Element {
  return needsUpload(state) ? <UploadVerdict text={text} /> : <>{text}</>;
}
