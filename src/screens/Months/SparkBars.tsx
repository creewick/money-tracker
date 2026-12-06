import { SparkBar } from './SparkBar';

type Props = { values: readonly number[]; focus: number };

export function SparkBars({ values, focus }: Props): React.JSX.Element {
  const top = Math.max(1, ...values);
  const bars = values.map((value, index) => (
    <SparkBar key={index} value={value} top={top} on={index === focus} />
  ));
  return <>{bars}</>;
}
