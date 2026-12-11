import { bindScreen } from '../../../app/bindScreen';
import { operationsVerdict } from '../../../domain/summary/operationsVerdict';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { OperationsArt } from './OperationsArt';
import { OperationsFoot } from './OperationsFoot';
import { OperationsVerdict } from './OperationsVerdict';
import { operationsParts } from './operationsParts';
import { StatementFreshness } from './StatementFreshness';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Операции', hue: CARD_HUES.operations, artShape: 'wide' } as const;
const LARGE_LINES = 10;

type Parts = ReturnType<typeof operationsParts>;
type FootProps = Pick<GlassCardProps, 'foot' | 'large'>;

export function operationsCard(input: SummaryInput): GlassCardProps {
  const children = <StatementFreshness input={input} />;
  const parts = operationsParts(input);
  const art = <OperationsArt {...parts} categories={input.categories} />;
  const onOpen = bindScreen(input.open, { name: 'operations' });
  return { ...LOOK, children, art, onOpen, ...operationsFoot(parts, input) };
}

function operationsFoot(parts: Parts, input: SummaryInput): FootProps {
  const { state, operations } = parts;
  const lines = { operations, categories: input.categories };
  const verdict = operationsVerdict(state);
  const latest = state.kind === 'sorted' && operations.length > 0;
  const text = <OperationsVerdict state={state} text={verdict} />;
  const foot = latest ? <OperationsFoot {...lines} count={1} /> : text;
  return { foot, large: { art: null, children: largeBody(lines, input), foot: text } };
}

type Lines = Omit<Parameters<typeof OperationsFoot>[0], 'count'>;

function largeBody(lines: Lines, input: SummaryInput): React.JSX.Element {
  return (
    <>
      <StatementFreshness input={input} />
      <OperationsFoot {...lines} count={LARGE_LINES} spaced />
    </>
  );
}
