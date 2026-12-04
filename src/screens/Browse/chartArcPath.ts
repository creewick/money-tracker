const CENTER = 17;
const RIGHT_ANGLE = 90;
const HALF_TURN = 180;

/** Дуга окружности радиуса `r` вокруг центра картинки 34×34, углы в градусах от 12 часов. */
export function chartArcPath(r: number, from: number, to: number): string {
  const point = (angle: number): string => {
    const t = ((angle - RIGHT_ANGLE) * Math.PI) / HALF_TURN;
    return `${(CENTER + r * Math.cos(t)).toFixed(2)} ${(CENTER + r * Math.sin(t)).toFixed(2)}`;
  };
  return `M ${point(from)} A ${String(r)} ${String(r)} 0 ${to - from > HALF_TURN ? '1' : '0'} 1 ${point(to)}`;
}
