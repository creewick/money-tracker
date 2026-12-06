const FULL = 100;

type Props = { value: number; top: number; on: boolean };

export function SparkBar({ value, top, on }: Props): React.JSX.Element {
  return <i data-on={on} style={{ height: `${String((value / top) * FULL)}%` }} />;
}
