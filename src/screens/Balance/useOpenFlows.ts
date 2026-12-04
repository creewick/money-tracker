import { useState } from 'react';
import type { FlowKind } from '../../domain/forecast/FlowKind';

type OpenFlows = { isOpen: (kind: FlowKind) => boolean; toggle: (kind: FlowKind) => void };
type Flows = ReadonlySet<FlowKind>;

export function useOpenFlows(): OpenFlows {
  const [open, setOpen] = useState<Flows>(new Set());
  const toggle = (kind: FlowKind): void => {
    setOpen((current) => toggled(current, kind));
  };
  return { isOpen: (kind) => open.has(kind), toggle };
}

function toggled(flows: Flows, kind: FlowKind): Flows {
  return flows.has(kind)
    ? new Set([...flows].filter((k) => k !== kind))
    : new Set([...flows, kind]);
}
