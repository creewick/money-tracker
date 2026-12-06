import { GaugeMark } from './GaugeMark';
import { shareAngle } from './shareAngle';

type Props = { share: number | undefined; revealed: boolean };

export function GaugeForecastMark({ share, revealed }: Props): React.JSX.Element | null {
  if (share === undefined) return null;
  return <GaugeMark angle={shareAngle(share)} forecast visible={revealed} />;
}
