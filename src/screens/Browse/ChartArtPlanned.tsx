import styles from './ChartArt.module.css';

type Cell = { x: number; y: number; flow?: 'expense' | 'income' };

const STEP = 9.5;
const LEFT = 4;
const SIZE = 3;
const MARKED: readonly Cell[] = [
  { x: 1, y: 0, flow: 'expense' },
  { x: 2, y: 1, flow: 'expense' },
  { x: 0, y: 2, flow: 'income' },
];
const CELLS: readonly Cell[] = Array.from({ length: SIZE * SIZE }, (_, i) => {
  const at = { x: i % SIZE, y: Math.floor(i / SIZE) };
  return MARKED.find((m) => m.x === at.x && m.y === at.y) ?? at;
});

export function ChartArtPlanned(): React.JSX.Element {
  return (
    <>
      {CELLS.map((cell) => (
        <PlannedCell key={`${String(cell.x)}${String(cell.y)}`} cell={cell} />
      ))}
    </>
  );
}

function PlannedCell({ cell }: { cell: Cell }): React.JSX.Element {
  const at = { x: LEFT + cell.x * STEP, y: LEFT + cell.y * STEP };
  return (
    <rect className={styles.day} data-flow={cell.flow} {...at} width="7.5" height="7.5" rx="1.8" />
  );
}
