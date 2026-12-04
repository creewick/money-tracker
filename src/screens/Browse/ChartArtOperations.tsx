import styles from './ChartArt.module.css';

const BARS = [{ height: 24 }, { height: 14 }, { height: 8 }, { height: 17 }];
const BOTTOM = 30;
const STEP = 7.5;
const LEFT = 3;

export function ChartArtOperations(): React.JSX.Element {
  return (
    <>
      {BARS.map((bar, i) => (
        <OperationsBar key={i} index={i} height={bar.height} />
      ))}
    </>
  );
}

function OperationsBar({ index, height }: { index: number; height: number }): React.JSX.Element {
  const at = { x: LEFT + index * STEP, y: BOTTOM - height };
  return <rect className={styles.bar} {...at} width="5.5" height={height} rx="1.4" />;
}
