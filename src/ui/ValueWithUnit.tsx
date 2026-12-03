type Props = { value: string; unit: string | undefined; unitClass: string | undefined };

export function ValueWithUnit({ value, unit, unitClass }: Props): React.JSX.Element {
  if (unit === undefined) return <>{value}</>;
  return (
    <>
      {value}
      <span className={unitClass}>{unit}</span>
    </>
  );
}
